from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ("resume", "0002_project"),
    ]

    operations = [
        migrations.RemoveField(
            model_name="project",
            name="skills",
        ),
    ]
