// ─────────────────────────────────────────
// ADMIN DASHBOARD LOGIC
// ─────────────────────────────────────────

// Role-based Access Control: Only admin@minnangadi.com is permitted
const currentUser = JSON.parse(localStorage.getItem("user"));
if (!currentUser || currentUser.email !== "admin@minnangadi.com") {
    alert("⚠️ Access Denied: Admin privileges required.");
    window.location.href = "./index.html";
}

const ADMIN_PASSWORD = "admin123"; // Change this to your preferred password

let allAdminProducts = [];
let allAdminOrders = [];

// ─────────────────────────────────────────
// PASSWORD GATE
// ─────────────────────────────────────────
function checkAdminPassword() {
    const input = document.getElementById("admin-password-input").value;
    const errorEl = document.getElementById("admin-gate-error");

    if (input === ADMIN_PASSWORD) {
        document.getElementById("admin-gate").style.display = "none";
        document.getElementById("admin-dashboard").classList.remove("hidden");
        initDashboard();
    } else {
        errorEl.classList.remove("hidden");
        document.getElementById("admin-password-input").value = "";
        document.getElementById("admin-password-input").focus();
    }
}

// Allow Enter key on password field
document.getElementById("admin-password-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkAdminPassword();
});

// ─────────────────────────────────────────
// INIT DASHBOARD
// ─────────────────────────────────────────
async function initDashboard() {
    await Promise.all([loadAdminProducts(), loadAdminOrders()]);
    updateStats();
}

// ─────────────────────────────────────────
// STATS
// ─────────────────────────────────────────
function updateStats() {
    document.getElementById("stat-products").textContent = allAdminProducts.length;
    document.getElementById("stat-orders").textContent = allAdminOrders.length;

    const revenue = allAdminOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    document.getElementById("stat-revenue").textContent = `₹${revenue.toLocaleString()}`;
}

// ─────────────────────────────────────────
// TAB SWITCHING
// ─────────────────────────────────────────
function switchTab(tab) {
    const sections = ['products', 'orders'];
    sections.forEach(s => {
        document.getElementById(`section-${s}`).classList.toggle('hidden', s !== tab);
        const tabBtn = document.getElementById(`tab-${s}`);
        tabBtn.classList.toggle('active-tab', s === tab);
        tabBtn.style.color = s === tab ? '#2563eb' : '';
        tabBtn.style.borderBottomColor = s === tab ? '#2563eb' : 'transparent';
    });
}

// ─────────────────────────────────────────
// PRODUCTS — LOAD
// ─────────────────────────────────────────
async function loadAdminProducts() {
    try {
        const res = await fetch('/products/');
        allAdminProducts = await res.json();
        renderAdminProducts(allAdminProducts);
    } catch (err) {
        document.getElementById("admin-products").innerHTML = `
            <div class="col-span-full text-center py-10">
                <p class="text-red-500 font-medium">⚠️ Could not connect to backend.</p>
            </div>
        `;
    }
}

// ─────────────────────────────────────────
// PRODUCTS — RENDER
// ─────────────────────────────────────────
function renderAdminProducts(products) {
    const container = document.getElementById("admin-products");
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = `
            <div class="col-span-full bg-white dark:bg-gray-900 p-10 rounded-2xl text-center border dark:border-gray-800">
                <div class="text-5xl mb-3">📭</div>
                <p class="text-gray-500 dark:text-gray-400">No products found.</p>
            </div>
        `;
        return;
    }

    products.forEach((product) => {
        container.innerHTML += `
            <div class="bg-white dark:bg-gray-900 rounded-2xl shadow border dark:border-gray-800 overflow-hidden flex flex-col group">
                <div class="relative overflow-hidden">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                        onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'"
                    >
                    <span class="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                        ${product.category}
                    </span>
                </div>
                <div class="p-4 flex flex-col flex-1">
                    <p class="text-xs text-gray-400 dark:text-gray-500 mb-1">ID: #${product.id}</p>
                    <h3 class="font-semibold dark:text-white line-clamp-1 mb-1">${product.name}</h3>
                    <div class="flex justify-between items-center mb-3">
                        <p class="text-blue-600 dark:text-blue-400 font-bold text-lg">₹${product.price.toLocaleString()}</p>
                        <p class="text-yellow-500 text-sm">⭐ ${product.rating}</p>
                    </div>
                    <button
                        onclick="deleteProduct(${product.id}, '${product.name.replace(/'/g, "\\'")}')"
                        class="mt-auto w-full bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 py-2 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/60 transition font-medium text-sm"
                    >
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;
    });
}

// ─────────────────────────────────────────
// PRODUCTS — SEARCH
// ─────────────────────────────────────────
document.getElementById("admin-search").addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = allAdminProducts.filter(p => p.name.toLowerCase().includes(query));
    renderAdminProducts(filtered);
});

// ─────────────────────────────────────────
// PRODUCTS — ADD
// ─────────────────────────────────────────
document.getElementById("product-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const product = {
        name: document.getElementById("name").value.trim(),
        price: parseFloat(document.getElementById("price").value),
        image: document.getElementById("image").value.trim(),
        category: document.getElementById("category").value,
        rating: parseFloat(document.getElementById("rating").value)
    };

    if (!product.name || !product.image || isNaN(product.price) || isNaN(product.rating)) {
        showToast("⚠️ Please fill in all fields correctly.");
        return;
    }

    try {
        const res = await fetch('/products/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });

        if (res.ok) {
            showToast(`✅ "${product.name}" added successfully!`);
            document.getElementById("product-form").reset();
            await loadAdminProducts();
            updateStats();
        } else {
            showToast("❌ Failed to add product.");
        }
    } catch (err) {
        showToast("❌ Cannot connect to backend.");
    }
});

// ─────────────────────────────────────────
// PRODUCTS — DELETE
// ─────────────────────────────────────────
async function deleteProduct(id, name) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;

    try {
        const res = await fetch(`/products/${id}`, { method: 'DELETE' });

        if (res.ok) {
            showToast(`🗑️ "${name}" deleted.`);
            await loadAdminProducts();
            updateStats();
        } else {
            showToast("❌ Failed to delete product.");
        }
    } catch (err) {
        showToast("❌ Cannot connect to backend.");
    }
}

// ─────────────────────────────────────────
// ORDERS — LOAD
// ─────────────────────────────────────────
async function loadAdminOrders() {
    try {
        const res = await fetch('/orders/');
        allAdminOrders = await res.json();
        renderAdminOrders(allAdminOrders);
    } catch (err) {
        document.getElementById("admin-orders").innerHTML = `
            <p class="text-red-500 text-center font-medium">⚠️ Could not connect to backend.</p>
        `;
    }
}

// ─────────────────────────────────────────
// ORDERS — RENDER
// ─────────────────────────────────────────
function renderAdminOrders(orders) {
    const container = document.getElementById("admin-orders");
    container.innerHTML = "";

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="bg-white dark:bg-gray-900 p-10 rounded-2xl text-center border dark:border-gray-800">
                <div class="text-5xl mb-3">📭</div>
                <p class="text-gray-500 dark:text-gray-400">No orders placed yet.</p>
            </div>
        `;
        return;
    }

    orders.slice().reverse().forEach((order, index) => {
        const date = order.date
            ? new Date(order.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
            : 'N/A';

        const itemsList = (order.items || []).map(item =>
            `<span class="inline-block bg-gray-100 dark:bg-gray-700 dark:text-gray-300 text-xs px-2 py-0.5 rounded-full">
                ${item.name} ×${item.quantity || 1}
            </span>`
        ).join('');

        container.innerHTML += `
            <div class="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow border dark:border-gray-800">
                <div class="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                        <h3 class="text-lg font-bold dark:text-white">Order #${order.id || (allAdminOrders.length - index)}</h3>
                        <p class="text-sm text-gray-500 dark:text-gray-400">${date}</p>
                    </div>
                    <span class="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 text-xs font-bold px-3 py-1 rounded-full">
                        ✓ Confirmed
                    </span>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                        <p class="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wide mb-1">Customer</p>
                        <p class="font-semibold dark:text-white">${order.customerName || '—'}</p>
                    </div>
                    <div>
                        <p class="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wide mb-1">Email</p>
                        <p class="font-semibold dark:text-white truncate">${order.customerEmail || '—'}</p>
                    </div>
                    <div>
                        <p class="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wide mb-1">Payment</p>
                        <p class="font-semibold dark:text-white">${order.paymentMethod || '—'}</p>
                    </div>
                    <div>
                        <p class="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wide mb-1">Total</p>
                        <p class="font-extrabold text-blue-600 dark:text-blue-400 text-base">₹${(order.total || 0).toLocaleString()}</p>
                    </div>
                </div>

                <div>
                    <p class="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wide mb-2">Items</p>
                    <div class="flex flex-wrap gap-2">${itemsList || '<span class="text-gray-400 text-xs">No items</span>'}</div>
                </div>
            </div>
        `;
    });
}