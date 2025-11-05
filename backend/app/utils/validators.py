import re

def validate_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def validate_password(password):
    # At least 6 characters
    return len(password) >= 6

def validate_config_key(key):
    # Between 100 and 1000 characters
    return 100 <= len(key) <= 1000

def validate_name(name):
    return len(name.strip()) > 0
