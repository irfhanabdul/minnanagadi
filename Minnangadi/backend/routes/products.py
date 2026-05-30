from flask import Blueprint, jsonify, request
import json
import os

products_bp = Blueprint('products', __name__)

DATA_FILE = os.path.join(os.path.dirname(__file__), '../data/products.json')

def load_products():
    with open(DATA_FILE, 'r') as f:
        return json.load(f)

def save_products(products):
    with open(DATA_FILE, 'w') as f:
        json.dump(products, f, indent=4)

@products_bp.route('/', methods=['GET'])
def get_all_products():
    products = load_products()
    return jsonify(products)

@products_bp.route('/<int:product_id>', methods=['GET'])
def get_product(product_id):
    products = load_products()
    product = next((p for p in products if p['id'] == product_id), None)
    if product:
        return jsonify(product)
    return jsonify({"error": "Product not found"}), 404

@products_bp.route('/', methods=['POST'])
def add_product():
    data = request.json
    products = load_products()
    # Auto increment ID
    new_id = max([p['id'] for p in products], default=0) + 1
    data['id'] = new_id
    products.append(data)
    save_products(products)
    return jsonify({"message": "Product added successfully", "product": data}), 201

@products_bp.route('/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    products = load_products()
    products = [p for p in products if p['id'] != product_id]
    save_products(products)
    return jsonify({"message": "Product deleted successfully"}), 200
