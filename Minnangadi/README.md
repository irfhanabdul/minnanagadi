# மின்னங்காடி (Minnangadi) 🛒

> **"மின்னங்காடி"** means **"Electronic Market"** in Tamil — a full-stack e-commerce web application built with **Flask + Vanilla JS + Tailwind CSS**.

---

## 🚀 Features

- 🛍️ **Product Listing** — Browse Electronics, Books, Fashion & Accessories
- 🔍 **Search & Filter** — Instant search and category-based filtering
- 🛒 **Shopping Cart** — Add/remove items, quantity controls, real-time total
- ❤️ **Wishlist** — Save favourite products
- 📦 **Orders** — Place orders and track history
- 👤 **User Auth** — Register and Login with session persistence
- 🔐 **Admin Dashboard** — Add and delete products
- 🌙 **Dark Mode** — Full dark/light theme toggle, seamlessly integrated in mobile view
- 📱 **Responsive** — Mobile-first, works perfectly on all screen sizes with accessible mobile menus
- 🛡️ **Security & UX Enhancements** — 
  - Prevents direct URL guessing/access for protected pages
  - Smart login redirects (returns users to their previous page)
  - Auto-refresh on logout for instant UI state update
  - Uses Port **5001** to avoid macOS AirPlay Receiver conflicts

---

## 🗂️ Project Structure

```
Minnangadi/
├── backend/
│   ├── main.py               # Flask app entry point
│   ├── routes/
│   │   ├── products.py       # Products API
│   │   ├── users.py          # Users Auth API
│   │   └── orders.py         # Orders API
│   ├── data/
│   │   ├── products.json     # Product data store
│   │   ├── users.json        # User data store
│   │   └── orders.json       # Orders data store
│   └── utils/
│       └── helper.py         # Shared JSON helpers
│
├── frontend/
│   ├── index.html            # Home page
│   ├── products.html         # All products page
│   ├── cart.html             # Shopping cart
│   ├── checkout.html         # Checkout form
│   ├── success.html          # Order confirmation
│   ├── orders.html           # Order history
│   ├── wishlist.html         # Saved items
│   ├── login.html            # Login page
│   ├── register.html         # Register page
│   ├── admin.html            # Admin dashboard
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── app.js            # Shared: cart, wishlist, dark mode, toast
│       ├── products.js       # Product listing & filtering
│       ├── cart.js           # Cart page logic
│       ├── checkout.js       # Checkout form logic
│       ├── orders.js         # Order history logic
│       ├── wishlist.js       # Wishlist page logic
│       ├── login.js          # Login logic
│       ├── register.js       # Register logic
│       ├── admin.js          # Admin dashboard logic
│       └── success.js        # Order success page
│
├── requirements.txt
└── README.md
```

---

## ⚙️ Setup & Run

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Minnangadi
```

### 2. Create a virtual environment

```bash
python3 -m venv venv
source venv/bin/activate        # macOS/Linux
venv\Scripts\activate           # Windows
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the backend

```bash
cd backend
python main.py
```

The server starts at: **http://127.0.0.1:5001**

### 5. Open the frontend

Open your browser and go to:

```
http://127.0.0.1:5001
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/products/` | Get all products |
| `GET` | `/products/<id>` | Get product by ID |
| `POST` | `/products/` | Add a new product |
| `DELETE` | `/products/<id>` | Delete a product |
| `POST` | `/users/register` | Register a user |
| `POST` | `/users/login` | Login a user |
| `POST` | `/orders/` | Place an order |
| `GET` | `/orders/` | Get all orders |
| `GET` | `/orders/user/<email>` | Get orders by user email |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Python, Flask, Flask-CORS |
| Frontend | HTML5, Vanilla JavaScript |
| Styling | Tailwind CSS (CDN), Custom CSS |
| Storage | JSON files (file-based) |
| Font | Poppins (Google Fonts) |

---

## 👤 Author

Built by **Abdul Irfhan** — 2026
