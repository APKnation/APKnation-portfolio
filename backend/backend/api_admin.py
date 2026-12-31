"""Authenticated JSON API used by the SPA admin dashboard.

Login returns a token signed with Django's SECRET_KEY (no extra DB tables and
no CSRF cookie needed). Send it on every admin request as:

    Authorization: Bearer <token>

All mutations are csrf_exempt on purpose: authentication is done with the
signed bearer token, never with a session cookie.
"""
import json

from django.contrib.auth import authenticate, get_user_model
from django.core import signing
from django.core.files.storage import default_storage
from django.http import JsonResponse
from django.http.multipartparser import MultiPartParser
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_http_methods

from portfolio.models import (
    Education as EducationModel,
    Experience as ExperienceModel,
    Profile as ProfileModel,
    Project as ProjectModel,
    Skill as SkillModel,
    SkillTopic as SkillTopicModel,
)

TOKEN_SALT = 'portfolio.admin.auth'
TOKEN_MAX_AGE = 60 * 60 * 24 * 7  # 7 days
RESUME_MAX_BYTES = 4 * 1024 * 1024  # Vercel rejects request bodies over 4.5 MB

# ---------------------------------------------------------------------------
# Token helpers
# ---------------------------------------------------------------------------


def _make_token(user):
    return signing.dumps({'uid': user.pk, 'u': user.username}, salt=TOKEN_SALT)


def _user_from_request(request):
    header = request.headers.get('Authorization', '')
    if not header.startswith('Bearer '):
        return None
    token = header[7:].strip()
    if not token:
        return None
    try:
        payload = signing.loads(token, salt=TOKEN_SALT, max_age=TOKEN_MAX_AGE)
    except signing.BadSignature:
        return None
    User = get_user_model()
    try:
        user = User.objects.get(pk=payload['uid'], username=payload['u'])
    except (User.DoesNotExist, KeyError, ValueError, TypeError):
        return None
    return user if user.is_active else None


def admin_required(view):
    def wrapped(request, *args, **kwargs):
        user = _user_from_request(request)
        if user is None:
            return JsonResponse({'error': 'Authentication required'}, status=401)
        request.admin_user = user
        return view(request, *args, **kwargs)

    wrapped.__name__ = view.__name__
    return wrapped


def _user_payload(user):
    return {
        'id': user.pk,
        'username': user.username,
        'is_superuser': user.is_superuser,
        'is_staff': user.is_staff,
    }


# ---------------------------------------------------------------------------
# Request parsing / value helpers
# ---------------------------------------------------------------------------


def _request_data(request):
    """Return (data dict, uploaded files).

    Django only auto-parses multipart bodies for POST, so PUT/PATCH uploads
    (used when editing an image) have to be parsed manually.
    """
    content_type = request.content_type or ''
    if 'application/json' in content_type:
        try:
            data = json.loads(request.body or b'{}')
            return (data if isinstance(data, dict) else {}), {}
        except (ValueError, TypeError):
            return {}, {}
    if request.method in ('PUT', 'PATCH') and 'multipart/form-data' in content_type:
        parser = MultiPartParser(request.META, request, request.upload_handlers, request.encoding)
        post, files = parser.parse()
        return {key: post.get(key) for key in post}, files
    return {key: request.POST.get(key) for key in request.POST}, request.FILES


def _json_value(value, default=None):
    """Turn form-encoded JSON strings back into lists/dicts safely."""
    if default is None:
        default = []
    if isinstance(value, (list, dict)):
        return value
    if value is None or value == '':
        return default
    if isinstance(value, str):
        try:
            parsed = json.loads(value)
            return parsed if isinstance(parsed, (list, dict)) else default
        except (ValueError, TypeError):
            return default
    return default


BOOL_FIELDS = {'featured'}
INT_FIELDS = {'level', 'sort_order', 'percent', 'skill'}


def _coerce(field, value):
    if field in BOOL_FIELDS:
        if isinstance(value, bool):
            return value
        return str(value).lower() in ('1', 'true', 'yes', 'on')
    if field in INT_FIELDS:
        try:
            return int(value)
        except (TypeError, ValueError):
            return 0
    return value


def _image_url(request, image):
    if not image:
        return ''
    try:
        if not image.storage.exists(image.name):
            return image.name
        return request.build_absolute_uri(image.url)
    except Exception:
        return str(image)


# ---------------------------------------------------------------------------
# Resource configuration
# ---------------------------------------------------------------------------

PROFILE_FIELDS = [
    'name', 'title', 'hero_intro', 'about_bio_1', 'about_bio_2', 'about_bio_3',
    'about_summary', 'location', 'email', 'phone', 'github_url', 'instagram_url',
    'whatsapp_number', 'tiktok_url', 'resume_url', 'contact_message', 'years_experience',
    'projects_count', 'skills_count', 'core_values_tags', 'core_values',
    'dev_approaches', 'skill_categories', 'hero_image', 'about_image',
]
PROFILE_IMAGE_FIELDS = {'hero_image', 'about_image'}
PROFILE_JSON_FIELDS = {
    'core_values_tags', 'core_values', 'dev_approaches', 'skill_categories',
}

RESOURCES = {
    'projects': {
        'model': ProjectModel,
        'fields': ['title', 'description', 'image', 'technologies', 'category',
                   'demo_url', 'github_url', 'featured', 'sort_order'],
        'json_fields': {'technologies'},
        'image_fields': {'image'},
        'order': ['sort_order', 'id'],
    },
    'skills': {
        'model': SkillModel,
        'fields': ['name', 'summary', 'description', 'level', 'color', 'image', 'sort_order'],
        'image_fields': {'image'},
        'order': ['sort_order', 'id'],
    },
    'experience': {
        'model': ExperienceModel,
        'fields': ['position', 'company', 'location', 'duration', 'description',
                   'technologies', 'achievements', 'sort_order'],
        'json_fields': {'technologies', 'achievements'},
        'order': ['sort_order', 'id'],
    },
    'education': {
        'model': EducationModel,
        'fields': ['education_type', 'degree', 'school', 'location', 'duration', 'status',
                   'description', 'coursework', 'sort_order'],
        'json_fields': {'coursework'},
        'order': ['sort_order', 'id'],
    },
    'topics': {
        'model': SkillTopicModel,
        'fields': ['skill', 'name', 'percent', 'sort_order'],
        'fk_fields': {'skill'},
        'order': ['skill_id', 'sort_order', 'id'],
    },
}


# ---------------------------------------------------------------------------
# Serializers / writers
# ---------------------------------------------------------------------------


def _serialize(resource, obj, request):
    if resource == 'profile':
        data = {f: getattr(obj, f, '') for f in PROFILE_FIELDS}
        for f in PROFILE_JSON_FIELDS:
            data[f] = _json_value(data[f], [])
        for f in PROFILE_IMAGE_FIELDS:
            data[f] = _image_url(request, getattr(obj, f, None))
        return data

    cfg = RESOURCES[resource]
    data = {'id': obj.pk}
    for f in cfg['fields']:
        if f in cfg.get('image_fields', set()):
            data[f] = _image_url(request, getattr(obj, f, None))
        elif f in cfg.get('fk_fields', set()):
            data[f] = getattr(obj, f + '_id', None)
        else:
            data[f] = getattr(obj, f, None)
    for f in cfg.get('json_fields', set()):
        data[f] = _json_value(data[f], [])

    if resource == 'skills':
        data['topics'] = [
            {'id': t.id, 'name': t.name, 'percent': t.percent, 'sort_order': t.sort_order}
            for t in obj.topics.all()
        ]
    if resource == 'topics':
        data['skill_name'] = obj.skill.name if obj.skill_id else ''
    return data


def _sync_topics(skill, items):
    """Replace a skill's topic list with the submitted array."""
    if not isinstance(items, list):
        return
    keep = []
    for item in items:
        if not isinstance(item, dict):
            continue
        name = str(item.get('name', '')).strip()
        if not name:
            continue
        topic_id = item.get('id')
        topic = None
        if topic_id:
            try:
                topic = SkillTopicModel.objects.get(pk=topic_id, skill=skill)
            except (SkillTopicModel.DoesNotExist, ValueError, TypeError):
                topic = None
        if topic is None:
            topic = SkillTopicModel(skill=skill)
        topic.name = name
        topic.percent = _coerce('percent', item.get('percent', 0))
        topic.sort_order = _coerce('sort_order', item.get('sort_order', 0))
        topic.save()
        keep.append(topic.pk)
    skill.topics.exclude(pk__in=keep).delete()


def _apply(resource, obj, request, payload, files):
    if resource == 'profile':
        fields, json_fields, image_fields, fk_fields = (
            PROFILE_FIELDS, PROFILE_JSON_FIELDS, PROFILE_IMAGE_FIELDS, set()
        )
    else:
        cfg = RESOURCES[resource]
        fields = cfg['fields']
        json_fields = cfg.get('json_fields', set())
        image_fields = cfg.get('image_fields', set())
        fk_fields = cfg.get('fk_fields', set())

    for f in fields:
        if f not in payload and f not in files:
            continue
        value = payload.get(f)
        if f in image_fields:
            uploaded = files.get(f)
            if uploaded is not None:
                setattr(obj, f, uploaded)
            continue
        if f in json_fields:
            setattr(obj, f, _json_value(value, []))
            continue
        if f in fk_fields:
            try:
                setattr(obj, f + '_id', int(value))
            except (TypeError, ValueError):
                pass
            continue
        setattr(obj, f, _coerce(f, value))

    obj.save()
    if resource == 'skills' and 'topics' in payload:
        _sync_topics(obj, _json_value(payload['topics'], []))
    return obj


# ---------------------------------------------------------------------------
# Auth endpoints
# ---------------------------------------------------------------------------


@csrf_exempt
@require_http_methods(['POST'])
def login_view(request):
    payload, _ = _request_data(request)
    username = str(payload.get('username', '')).strip()
    password = str(payload.get('password', ''))
    if not username or not password:
        return JsonResponse({'error': 'Username and password are required'}, status=400)
    user = authenticate(request, username=username, password=password)
    if user is None or not user.is_active:
        return JsonResponse({'error': 'Invalid username or password'}, status=401)
    return JsonResponse({'token': _make_token(user), 'user': _user_payload(user)})


@csrf_exempt
@require_http_methods(['POST'])
def logout_view(request):
    # Stateless tokens are cleared client-side; kept for a symmetrical API.
    return JsonResponse({'ok': True})


@require_GET
def me_view(request):
    user = _user_from_request(request)
    if user is None:
        return JsonResponse({'authenticated': False}, status=401)
    return JsonResponse({'authenticated': True, 'user': _user_payload(user)})


# ---------------------------------------------------------------------------
# CRUD endpoints
# ---------------------------------------------------------------------------


@csrf_exempt
@admin_required
@require_http_methods(['GET', 'POST'])
def profile_view(request):
    profile = ProfileModel.objects.first()
    if request.method == 'GET':
        return JsonResponse(_serialize('profile', profile, request) if profile else {})
    payload, files = _request_data(request)
    if profile is None:
        profile = ProfileModel()
    for f in PROFILE_IMAGE_FIELDS:
        if _coerce('featured', payload.get(f'remove_{f}', False)):
            setattr(profile, f, None)
    _apply('profile', profile, request, payload, files)
    return JsonResponse(_serialize('profile', profile, request))


@csrf_exempt
@admin_required
@require_http_methods(['GET', 'POST'])
def resource_list(request, resource):
    if resource not in RESOURCES:
        return JsonResponse({'error': 'Unknown resource'}, status=404)
    cfg = RESOURCES[resource]
    queryset = cfg['model'].objects.order_by(*cfg['order'])
    if request.method == 'GET':
        return JsonResponse([_serialize(resource, o, request) for o in queryset], safe=False)
    payload, files = _request_data(request)
    obj = _apply(resource, cfg['model'](), request, payload, files)
    return JsonResponse(_serialize(resource, obj, request), status=201)


@csrf_exempt
@admin_required
@require_http_methods(['GET', 'PUT', 'PATCH', 'DELETE'])
def resource_detail(request, resource, pk):
    if resource not in RESOURCES:
        return JsonResponse({'error': 'Unknown resource'}, status=404)
    cfg = RESOURCES[resource]
    try:
        obj = cfg['model'].objects.get(pk=pk)
    except cfg['model'].DoesNotExist:
        return JsonResponse({'error': 'Not found'}, status=404)

    if request.method == 'GET':
        return JsonResponse(_serialize(resource, obj, request))
    if request.method == 'DELETE':
        obj.delete()
        return JsonResponse({'ok': True})
    payload, files = _request_data(request)
    obj = _apply(resource, obj, request, payload, files)
    return JsonResponse(_serialize(resource, obj, request))


@csrf_exempt
@admin_required
@require_http_methods(['POST'])
def resume_upload(request):
    """Store a PDF resume and point the profile at it."""
    upload = request.FILES.get('resume')
    if upload is None:
        return JsonResponse({'error': 'Choose a PDF file'}, status=400)
    if upload.size > RESUME_MAX_BYTES:
        return JsonResponse({'error': 'Resume must be 4 MB or smaller'}, status=400)
    is_pdf = upload.name.lower().endswith('.pdf') and upload.read(5) == b'%PDF-'
    upload.seek(0)
    if not is_pdf:
        return JsonResponse({'error': 'Only PDF files are allowed'}, status=400)

    name = default_storage.save('resume/resume.pdf', upload)
    url = default_storage.url(name)
    if url.startswith('https://'):
        url += '?download=1'  # Blob sends the file as an attachment

    profile = ProfileModel.objects.first() or ProfileModel()
    profile.resume_url = url
    profile.save()
    return JsonResponse({'resume_url': url})
