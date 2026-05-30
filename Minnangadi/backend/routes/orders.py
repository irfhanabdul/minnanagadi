from flask import Blueprint, request, jsonify
import json
import os
import sys

sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from utils.helper import load_json, save_json

orders_bp = Blueprint('orders', __name__)

DATA_FILE = os.path.join(os.path.dirname(__file__), '../data/orders.json')


@orders_bp.route('/', methods=['POST'])
def place_order():
    data = request.json
    orders = load_json(DATA_FILE)
    # Auto-assign order ID
    new_id = max([o.get('id', 0) for o in orders], default=0) + 1
    data['id'] = new_id
    orders.append(data)
    save_json(DATA_FILE, orders)
    return jsonify({"message": "Order placed successfully", "orderId": new_id}), 201


@orders_bp.route('/', methods=['GET'])
def get_orders():
    orders = load_json(DATA_FILE)
    return jsonify(orders)


@orders_bp.route('/user/<string:email>', methods=['GET'])
def get_orders_by_user(email):
    """Return all orders for a specific user by email."""
    orders = load_json(DATA_FILE)
    user_orders = [o for o in orders if o.get('customerEmail', '').lower() == email.lower()]
    return jsonify(user_orders)
