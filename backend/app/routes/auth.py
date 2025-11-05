from flask import Blueprint, request, jsonify
import jwt
import os
from datetime import datetime, timedelta
from app.models.user import create_user, get_user_by_email, User
from app.utils.validators import validate_email, validate_password, validate_config_key, validate_name

bp = Blueprint('auth', __name__)

def create_token(email):
    payload = {
        'email': email,
        'exp': datetime.utcnow() + timedelta(days=1)
    }
    return jwt.encode(payload, os.getenv('JWT_SECRET_KEY'), algorithm='HS256')

@bp.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    
    email = data.get('email', '').strip()
    password = data.get('password', '')
    confirm_password = data.get('confirmPassword', '')
    first_name = data.get('firstName', '').strip()
    last_name = data.get('lastName', '').strip()
    
    # Validation
    if not validate_name(first_name):
        return jsonify({'error': 'First name is required'}), 400
    
    if not validate_name(last_name):
        return jsonify({'error': 'Last name is required'}), 400
    
    if not validate_email(email):
        return jsonify({'error': 'Invalid email format'}), 400
    
    if not validate_password(password):
        return jsonify({'error': 'Password must be at least 6 characters'}), 400
    
    if password != confirm_password:
        return jsonify({'error': 'Passwords do not match'}), 400
    
    # Create user
    user = create_user(email, password, first_name, last_name)
    
    if not user:
        return jsonify({'error': 'User already exists'}), 409
    
    # Generate token
    token = create_token(email)
    
    return jsonify({
        'message': 'User created successfully',
        'token': token,
        'user': user.to_dict()
    }), 201

@bp.route('/signin', methods=['POST'])
def signin():
    data = request.get_json()
    
    email = data.get('email', '').strip()
    password = data.get('password', '')
    
    # Validation
    if not validate_email(email):
        return jsonify({'error': 'Invalid email format'}), 400
    
    if not password:
        return jsonify({'error': 'Password is required'}), 400
    
    # Get user
    user = get_user_by_email(email)
    
    if not user or not User.verify_password(password, user.password_hash):
        return jsonify({'error': 'Invalid credentials'}), 401
    
    # Generate token
    token = create_token(email)
    
    return jsonify({
        'message': 'Login successful',
        'token': token,
        'user': user.to_dict()
    }), 200

@bp.route('/verify-config', methods=['POST'])
def verify_config():
    data = request.get_json()
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    config_key = data.get('configKey', '')
    
    if not token:
        return jsonify({'error': 'Authorization required'}), 401
    
    try:
        payload = jwt.decode(token, os.getenv('JWT_SECRET_KEY'), algorithms=['HS256'])
        email = payload['email']
    except jwt.ExpiredSignatureError:
        return jsonify({'error': 'Token expired'}), 401
    except jwt.InvalidTokenError:
        return jsonify({'error': 'Invalid token'}), 401
    
    if not validate_config_key(config_key):
        return jsonify({'error': 'Configuration key must be between 100 and 1000 characters'}), 400
    
    user = get_user_by_email(email)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    user.set_config_key(config_key)
    
    return jsonify({
        'message': 'Configuration key verified successfully',
        'user': user.to_dict()
    }), 200
