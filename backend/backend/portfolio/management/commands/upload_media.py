"""Copy the local media/ folder to Vercel Blob, keeping the stored file names."""
import mimetypes

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from vercel.blob.sync import put_blob


class Command(BaseCommand):
    help = 'Upload local media files to Vercel Blob (needs BLOB_READ_WRITE_TOKEN).'

    def handle(self, *args, **options):
        if not settings.USE_BLOB:
            raise CommandError('Set BLOB_READ_WRITE_TOKEN first.')
        for path in sorted(settings.MEDIA_ROOT.rglob('*')):
            if not path.is_file() or path.name.startswith('.'):
                continue
            name = path.relative_to(settings.MEDIA_ROOT).as_posix()
            put_blob(
                name,
                path.read_bytes(),
                access='public',
                content_type=mimetypes.guess_type(name)[0],
                allow_overwrite=True,
            )
            self.stdout.write(f'Uploaded {name}')
