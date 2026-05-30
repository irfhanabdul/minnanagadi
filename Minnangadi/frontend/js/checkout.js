// ─────────────────────────────────────────
// CHECKOUT PAGE LOGIC
// ─────────────────────────────────────────

// Redirect to login if user is not logged in
const savedUser = JSON.parse(localStorage.getItem("user"));
if (!savedUser) {
    // Show premium overlay modal instead of alert
    document.addEventListener("DOMContentLoaded", () => {
        const overlay = document.createElement("div");
        overlay.id = "login-modal-overlay";
        overlay.className = "fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4";
        overlay.innerHTML = `
            <div class="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center border dark:border-gray-800 transform scale-95 transition-all duration-300" id="login-modal-content">
                <div class="text-6xl mb-4">🔐</div>
                <h2 class="text-2xl font-bold mb-3 dark:text-white">Login Required</h2>
                <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                    Please log in or register to complete your order and track your delivery on மின்னங்காடி.
                </p>
                <div class="flex flex-col gap-3">
                    <a href="./login.html?redirect=checkout.html" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition duration-300 text-center shadow-lg shadow-blue-600/20">
                        Log In Now 🚀
                    </a>
                    <a href="./register.html?redirect=checkout.html" class="bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-white font-semibold py-3 px-6 rounded-xl transition duration-300 text-center">
                        Create an Account
                    </a>
                    <a href="./cart.html" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xs mt-2 underline">
                        Cancel & Return to Cart
                    </a>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        
        // Disable scroll
        document.body.style.overflow = "hidden";

        // Smooth pop-in
        setTimeout(() => {
            const content = document.getElementById("login-modal-content");
            if (content) {
                content.classList.remove("scale-95");
                content.classList.add("scale-100");
            }
        }, 10);
    });
}

const checkoutForm = document.getElementById("checkout-form");

// Pre-fill fields if user is logged in
if (savedUser) {
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    if (nameField && savedUser.name) nameField.value = savedUser.name;
    if (emailField && savedUser.email) emailField.value = savedUser.email;
}

// Populate Order Summary
function renderOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const summaryItems = document.getElementById("summary-items");
    const summaryTotal = document.getElementById("summary-total");

    if (!summaryItems) return;

    if (cart.length === 0) {
        summaryItems.innerHTML = `<p class="text-gray-500">Your cart is empty.</p>`;
        if (summaryTotal) summaryTotal.textContent = "₹0";
        return;
    }

    let total = 0;
    summaryItems.innerHTML = cart.map(item => {
        const subtotal = item.price * (item.quantity || 1);
        total += subtotal;
        return `<div class="flex justify-between">
            <span>${item.name} × ${item.quantity || 1}</span>
            <span>₹${subtotal.toLocaleString()}</span>
        </div>`;
    }).join('');

    if (summaryTotal) summaryTotal.textContent = `₹${total.toLocaleString()}`;
}

renderOrderSummary();

// Submit Order
checkoutForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!name || !address || !email) {
        showToast("⚠️ Please fill in all fields");
        return;
    }

    if (cart.length === 0) {
        showToast("⚠️ Your cart is empty!");
        return;
    }

    const total = cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);

    const order = {
        customerName: name,
        customerEmail: email,
        customerAddress: address,
        paymentMethod: payment,
        items: cart,
        total: total,
        date: new Date().toISOString()
    };

    try {
        const response = await fetch('/orders/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        });

        if (response.ok) {
            const result = await response.json();
            order.id = result.orderId;
            localStorage.setItem("latestOrder", JSON.stringify(order));
            localStorage.removeItem("cart");
            window.location.href = "./success.html";
        } else {
            showToast("❌ Failed to place order. Try again.");
        }
    } catch (error) {
        console.error("Order error:", error);
        showToast("❌ Cannot connect to server. Make sure backend is running.");
    }
});