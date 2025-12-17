#!/usr/bin/env python3
import os
import sys
import django
from django.core.management import execute_from_command_line

# Add the django_app directory to the Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'django_app'))

# Set Django settings module
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'vehicle_marketplace.settings')

# Setup Django
django.setup()

# Start the development server
if __name__ == '__main__':
    execute_from_command_line(['manage.py', 'runserver', '0.0.0.0:8000'])