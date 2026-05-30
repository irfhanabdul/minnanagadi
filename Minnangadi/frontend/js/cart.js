// ─────────────────────────────────────────
// CART PAGE LOGIC
// ─────────────────────────────────────────

const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Load and render cart
function loadCart() {
    const cart = getCart();
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="bg-white dark:bg-gray-900 p-10 rounded-2xl shadow-md text-center col-span-full">
                <div class="text-6xl mb-4">🛒</div>
                <h2 class="text-2xl font-bold dark:text-white mb-2">Your cart is empty</h2>
                <a href="./index.html" class="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700">
                    Continue Shopping
                </a>
            </div>
        `;
        cartTotal.innerText = "₹0";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * (item.quantity || 1);

        cartItemsContainer.innerHTML += `
            <div class="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-md flex gap-4 items-center border dark:border-gray-800">
                <img 
                    src="${item.image || 'https://via.placeholder.com/80'}" 
                    alt="${item.name}"
                    class="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                >
                <div class="flex-1 min-w-0">
                    <h3 class="text-lg font-semibold dark:text-white truncate">${item.name}</h3>
                    <p class="text-blue-600 dark:text-blue-400 font-bold">₹${item.price}</p>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                    <button 
                        onclick="changeQty(${index}, -1)"
                        class="w-8 h-8 bg-gray-100 dark:bg-gray-700 dark:text-white rounded-lg font-bold text-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                    >−</button>
                    <span class="w-6 text-center font-semibold dark:text-white">${item.quantity || 1}</span>
                    <button 
                        onclick="changeQty(${index}, 1)"
                        class="w-8 h-8 bg-gray-100 dark:bg-gray-700 dark:text-white rounded-lg font-bold text-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                    >+</button>
                </div>
                <div class="text-right flex-shrink-0 ml-2">
                    <p class="font-bold text-gray-800 dark:text-white">₹${(item.price * (item.quantity || 1)).toLocaleString()}</p>
                    <button 
                        onclick="removeItem(${index})"
                        class="text-red-500 text-sm hover:underline mt-1"
                    >Remove</button>
                </div>
            </div>
        `;
    });

    cartTotal.innerText = `₹${total.toLocaleString()}`;
}

// Change quantity (delta = +1 or -1)
function changeQty(index, delta) {
    const cart = getCart();
    cart[index].quantity = (cart[index].quantity || 1) + delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
    loadCart();
    updateCartBadge();
}

// Remove item entirely
function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    loadCart();
    updateCartBadge();
}

// Init
loadCart();