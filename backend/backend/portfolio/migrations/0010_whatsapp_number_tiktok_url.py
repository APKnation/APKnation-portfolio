import re

from django.db import migrations, models


def copy_socials(apps, schema_editor):
    Profile = apps.get_model('portfolio', 'Profile')
    for profile in Profile.objects.all():
        match = re.search(r'(?:wa\.me/|phone=)\+?(\d+)', profile.whatsapp_url or '')
        profile.whatsapp_number = match.group(1)[:20] if match else ''
        profile.tiktok_url = 'https://www.tiktok.com/@APKnation'
        profile.save(update_fields=['whatsapp_number', 'tiktok_url'])


class Migration(migrations.Migration):
    dependencies = [('portfolio', '0009_profile_about_image_profile_hero_image')]

    operations = [
        migrations.AddField(
            model_name='profile',
            name='whatsapp_number',
            field=models.CharField(blank=True, default='', max_length=20),
        ),
        migrations.AddField(
            model_name='profile',
            name='tiktok_url',
            field=models.URLField(blank=True, default=''),
        ),
        migrations.RunPython(copy_socials, migrations.RunPython.noop),
        migrations.RemoveField(model_name='profile', name='whatsapp_url'),
    ]
