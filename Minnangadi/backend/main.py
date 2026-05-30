import os
from flask import Flask, jsonify, send_from_directory, redirect
from flask_cors import CORS
from routes.products import products_bp
from routes.users import users_bp
from routes.orders import orders_bp

# Initialize Flask with frontend folder as static
app = Flask(__name__, static_folder='../frontend')
CORS(app)

# Register Blueprints
app.register_blueprint(products_bp, url_prefix='/products')
app.register_blueprint(users_bp, url_prefix='/users')
app.register_blueprint(orders_bp, url_prefix='/orders')

# ─────────────────────────────────────────
# CLEAN ROUTES
# ─────────────────────────────────────────
@app.route("/")
def home():
    return send_from_directory(app.static_folder, 'index.html')

@app.route("/products")
def products_page():
    return send_from_directory(app.static_folder, 'products.html')

@app.route("/cart")
def cart_page():
    return send_from_directory(app.static_folder, 'cart.html')

@app.route("/checkout")
def checkout_page():
    return send_from_directory(app.static_folder, 'checkout.html')

@app.route("/wishlist")
def wishlist_page():
    return send_from_directory(app.static_folder, 'wishlist.html')

@app.route("/orders")
def orders_page():
    return send_from_directory(app.static_folder, 'orders.html')

@app.route("/login")
def login_page():
    return send_from_directory(app.static_folder, 'login.html')

@app.route("/register")
def register_page():
    return send_from_directory(app.static_folder, 'register.html')

@app.route("/admin")
def admin_page():
    return send_from_directory(app.static_folder, 'admin.html')

@app.route("/success")
def success_page():
    return send_from_directory(app.static_folder, 'success.html')

# Catch-all route to serve other static files (CSS, JS, images)
# and redirect direct .html hits to professional clean URLs.
@app.route('/<path:path>')
def serve_static(path):
    if path.endswith('.html'):
        clean_route = '/' + path.rsplit('.html', 1)[0]
        if clean_route == '/index':
            return redirect('/')
        return redirect(clean_route)
    return send_from_directory(app.static_folder, path)

# Run Server
if __name__ == "__main__":
    app.run(debug=True, port=5001)