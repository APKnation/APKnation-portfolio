"""Django file storage backed by a public Vercel Blob store."""
import mimetypes
import os
import posixpath
import uuid
from urllib.parse import quote
from urllib.request import urlopen

from django.core.exceptions import SuspiciousFileOperation
from django.core.files.base import ContentFile
from django.core.files.storage import Storage
from django.utils.deconstruct import deconstructible
from vercel.blob.sync import delete_blob, put_blob

ALLOWED_EXTENSIONS = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.pdf'}


def _base_url():
    store_id = os.environ.get('BLOB_STORE_ID', '').strip().removeprefix('store_')
    if not store_id:
        # Token format: vercel_blob_rw_<storeId>_<secret>
        store_id = os.environ['BLOB_READ_WRITE_TOKEN'].split('_')[3]
    return f'https://{store_id.lower()}.public.blob.vercel-storage.com/'


@deconstructible
class VercelBlobStorage(Storage):
    def _save(self, name, content):
        if posixpath.splitext(name)[1].lower() not in ALLOWED_EXTENSIONS:
            raise SuspiciousFileOperation('Only PNG, JPG, WebP, GIF and PDF files are allowed.')
        content.seek(0)
        put_blob(
            name,
            content.read(),
            access='public',
            content_type=mimetypes.guess_type(name)[0],
        )
        return name

    def get_available_name(self, name, max_length=None):
        # A random suffix avoids collisions without a network lookup.
        root, ext = posixpath.splitext(name)
        suffix = f'_{uuid.uuid4().hex[:8]}{ext}'
        if max_length:
            root = root[:max_length - len(suffix)]
        return root + suffix

    def exists(self, name):
        # Uploads live under a folder; bare names are legacy frontend assets.
        return '/' in name

    def url(self, name):
        return _base_url() + quote(name)

    def delete(self, name):
        if name and self.exists(name):
            delete_blob(self.url(name))

    def _open(self, name, mode='rb'):
        with urlopen(self.url(name), timeout=10) as response:
            return ContentFile(response.read(), name=name)
