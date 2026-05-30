from flask import Blueprint, request, jsonify
import json
import os

users_bp = Blueprint('users', __name__)

DATA_FILE = os.path.join(os.path.dirname(__file__), '../data/users.json')

def load_users():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, 'r') as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []

def save_users(users):
    with open(DATA_FILE, 'w') as f:
        json.dump(users, f, indent=4)

@users_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    users = load_users()
    
    if any(u['email'] == data['email'] for u in users):
        return jsonify({"error": "User already exists"}), 400
    
    users.append(data)
    save_users(users)
    return jsonify({"message": "Registration successful"}), 201

@users_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    users = load_users()
    
    user = next((u for u in users if u['email'] == data['email'] and u['password'] == data['password']), None)
    
    if user:
        return jsonify({"message": "Login successful", "user": {"name": user['name'], "email": user['email']}}), 200
    
    return jsonify({"error": "Invalid credentials"}), 401
