// ─────────────────────────────────────────
// ORDERS PAGE LOGIC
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
                <div class="text-6xl mb-4">📦</div>
                <h2 class="text-2xl font-bold mb-3 dark:text-white">Order History</h2>
                <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                    Please log in or register to view your order history and track active deliveries on மின்னங்காடி.
                </p>
                <div class="flex flex-col gap-3">
                    <a href="./login.html?redirect=orders.html" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition duration-300 text-center shadow-lg shadow-blue-600/20">
                        Log In Now 🚀
                    </a>
                    <a href="./register.html?redirect=orders.html" class="bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-white font-semibold py-3 px-6 rounded-xl transition duration-300 text-center">
                        Create an Account
                    </a>
                    <a href="./index.html" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xs mt-2 underline">
                        Back to Shop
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

const ordersContainer = document.getElementById("orders-container");

async function loadOrders() {
    try {
        const user = JSON.parse(localStorage.getItem("user"));
        let url = '/orders/';

        // If user is logged in, filter by their email
        if (user && user.email) {
            url = `/orders/user/${encodeURIComponent(user.email)}`;
        }

        const response = await fetch(url);
        const orders = await response.json();

        ordersContainer.innerHTML = "";

        if (orders.length === 0) {
            ordersContainer.innerHTML = `
                <div class="bg-white dark:bg-gray-900 p-12 rounded-2xl shadow-md text-center border dark:border-gray-800">
                    <div class="text-6xl mb-4">📭</div>
                    <h2 class="text-2xl font-bold dark:text-white mb-2">No orders yet</h2>
                    <p class="text-gray-500 dark:text-gray-400 mb-6">You haven't placed any orders yet.</p>
                    <a href="./index.html" class="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
                        Start Shopping
                    </a>
                </div>
            `;
            return;
        }

        orders.slice().reverse().forEach((order, index) => {
            const date = order.date ? new Date(order.date).toLocaleDateString('en-IN', {
                year: 'numeric', month: 'short', day: 'numeric'
            }) : 'N/A';

            const itemsList = (order.items || []).map(item =>
                `<li class="flex justify-between text-sm">
                    <span class="text-gray-600 dark:text-gray-400">${item.name} × ${item.quantity || 1}</span>
                    <span class="font-medium dark:text-white">₹${(item.price * (item.quantity || 1)).toLocaleString()}</span>
                </li>`
            ).join('');

            ordersContainer.innerHTML += `
                <div class="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border dark:border-gray-800">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h2 class="text-xl font-bold dark:text-white">Order #${order.id || (orders.length - index)}</h2>
                            <p class="text-sm text-gray-500 dark:text-gray-400">${date}</p>
                        </div>
                        <span class="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 text-xs font-semibold px-3 py-1 rounded-full">
                            ✓ Confirmed
                        </span>
                    </div>
                    <ul class="space-y-2 mb-4">${itemsList}</ul>
                    <div class="border-t dark:border-gray-700 pt-4 grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                        <div>
                            <p class="text-gray-500 dark:text-gray-400">Customer</p>
                            <p class="font-medium dark:text-white">${order.customerName}</p>
                        </div>
                        <div>
                            <p class="text-gray-500 dark:text-gray-400">Payment</p>
                            <p class="font-medium dark:text-white">${order.paymentMethod}</p>
                        </div>
                        <div>
                            <p class="text-gray-500 dark:text-gray-400">Total</p>
                            <p class="font-bold text-blue-600 dark:text-blue-400 text-base">₹${(order.total || 0).toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.error("Load orders error:", error);
        ordersContainer.innerHTML = `
            <div class="text-center py-10">
                <p class="text-red-500 font-medium">⚠️ Could not load orders. Make sure the backend is running.</p>
            </div>
        `;
    }
}

loadOrders();