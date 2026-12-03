# Portfolio Admin (SPA dashboard)

The public "Admin" link in the navbar now opens the dashboard at `/admin/login`
in the Vue app. Log in there with a Django user account to add, edit and delete
every piece of portfolio content (profile, projects, skills, experience,
education and skill topics). Any change is reflected on the public site
immediately (the frontend store is refreshed after each save).

## 1. Create / use an admin account

You can use the existing Django superuser, or create a new one:

```bash
cd backend
../venv/bin/python manage.py createsuperuser
```

Only active Django users can log in. Superusers/staff work by default.

## 2. Start both servers

```bash
# terminal 1 (Django)
cd backend/backend
../venv/bin/python manage.py runserver 127.0.0.1:8000

# terminal 2 (Vue)
cd frontend
npm run dev
```

Open http://localhost:3000/admin/login and sign in.

## 3. API reference

All admin endpoints accept `Authorization: Bearer <token>` where `<token>` is
returned by the login endpoint. Tokens are signed with Django's `SECRET_KEY`
and expire after 7 days. Mutating requests are `csrf_exempt` because auth is
stateless (bearer token, not a session cookie).

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login/` | `{username, password}` -> `{token, user}` |
| POST | `/api/auth/logout/` | Clears the session (client-side) |
| GET | `/api/auth/me/` | Check whether the token is valid |
| GET/POST | `/api/admin/profile/` | Read / update the single profile (POST upserts) |
| GET/POST | `/api/admin/projects/` | List / create projects |
| GET/PUT/DELETE | `/api/admin/projects/<id>/` | Read / update / delete a project |
| GET/POST | `/api/admin/skills/` | List / create skills |
| GET/PUT/DELETE | `/api/admin/skills/<id>/` | Read / update / delete a skill |
| GET/POST | `/api/admin/experience/` | List / create experience entries |
| GET/PUT/DELETE | `/api/admin/experience/<id>/` | Read / update / delete an entry |
| GET/POST | `/api/admin/education/` | List / create education entries |
| GET/PUT/DELETE | `/api/admin/education/<id>/` | Read / update / delete an entry |
| GET/POST | `/api/admin/topics/` | List / create skill topics |
| GET/PUT/DELETE | `/api/admin/topics/<id>/` | Read / update / delete a topic |

`skills` also accepts a `topics` array on create/update, which is synced in one
request. `image` fields accept a file upload (multipart/form-data); on update,
omitting the file keeps the existing image.

The original Django admin at `/admin/` still works and remains available as a
fallback.
