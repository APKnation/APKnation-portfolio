"""URL routes for the portfolio JSON API."""
from django.urls import path

import api_admin
import views

urlpatterns = [
    # Public read-only endpoints
    path('projects/', views.project_list),
    path('projects/<int:project_id>/', views.project_detail),
    path('skills/', views.skill_list),
    path('experience/', views.experience_list),
    path('education/', views.education_list),
    path('contact/', views.contact_detail),
    path('profile/', views.profile_detail),

    # Admin authentication
    path('auth/login/', api_admin.login_view),
    path('auth/logout/', api_admin.logout_view),
    path('auth/me/', api_admin.me_view),

    # Admin CRUD (all require a Bearer token) - keep specific routes first
    path('admin/profile/', api_admin.profile_view),
    path('admin/resume/', api_admin.resume_upload),
    path('admin/<str:resource>/', api_admin.resource_list),
    path('admin/<str:resource>/<int:pk>/', api_admin.resource_detail),
]
