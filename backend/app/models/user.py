import bcrypt
from datetime import datetime

# In-memory user storage (for demo purposes)
users_db = {}

class User:
    def __init__(self, email, password, first_name, last_name):
        self.email = email
        self.password_hash = self.hash_password(password)
        self.first_name = first_name
        self.last_name = last_name
        self.created_at = datetime.utcnow()
        self.config_key = None
    
    @staticmethod
    def hash_password(password):
        return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    @staticmethod
    def verify_password(password, password_hash):
        return bcrypt.checkpw(password.encode('utf-8'), password_hash.encode('utf-8'))
    
    def set_config_key(self, key):
        self.config_key = key
    
    def to_dict(self):
        return {
            'email': self.email,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'has_config_key': self.config_key is not None
        }

def create_user(email, password, first_name, last_name):
    if email in users_db:
        return None
    user = User(email, password, first_name, last_name)
    users_db[email] = user
    return user

def get_user_by_email(email):
    return users_db.get(email)
