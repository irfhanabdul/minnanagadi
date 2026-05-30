// ─────────────────────────────────────────
// WISHLIST PAGE LOGIC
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
                <div class="text-6xl mb-4">❤️</div>
                <h2 class="text-2xl font-bold mb-3 dark:text-white">My Wishlist</h2>
                <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                    Please log in or register to save your favorite items and check them out later on மின்னங்காடி.
                </p>
                <div class="flex flex-col gap-3">
                    <a href="./login.html?redirect=wishlist.html" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition duration-300 text-center shadow-lg shadow-blue-600/20">
                        Log In Now 🚀
                    </a>
                    <a href="./register.html?redirect=wishlist.html" class="bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-white font-semibold py-3 px-6 rounded-xl transition duration-300 text-center">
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

const wishlistContainer = document.getElementById("wishlist-items");

function loadWishlist() {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `
            <div class="col-span-full bg-white dark:bg-gray-900 p-12 rounded-2xl shadow-md text-center border dark:border-gray-800">
                <div class="text-6xl mb-4">💔</div>
                <h2 class="text-2xl font-bold dark:text-white mb-2">Your wishlist is empty</h2>
                <p class="text-gray-500 dark:text-gray-400 mb-6">Save items you love for later.</p>
                <a href="./index.html" class="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
                    Browse Products
                </a>
            </div>
        `;
        return;
    }

    wishlist.forEach((item, index) => {
        wishlistContainer.innerHTML += `
            <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden border dark:border-gray-800 flex flex-col group">
                <div class="relative overflow-hidden">
                    <img 
                        src="${item.image || 'https://via.placeholder.com/300x200?text=No+Image'}" 
                        alt="${item.name}"
                        class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    >
                </div>
                <div class="p-4 flex flex-col flex-1">
                    <h3 class="font-semibold dark:text-white mb-1 line-clamp-2">${item.name}</h3>
                    <p class="text-blue-600 dark:text-blue-400 font-bold text-lg mb-4 mt-auto">₹${item.price.toLocaleString()}</p>
                    <div class="flex gap-2">
                        <button 
                            onclick="moveToCart(${index})"
                            class="flex-1 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition text-sm font-medium"
                        >Add to Cart</button>
                        <button 
                            onclick="removeFromWishlist(${index})"
                            class="w-10 h-10 bg-red-50 dark:bg-red-900/30 text-red-500 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/60 transition flex items-center justify-center"
                            title="Remove"
                        >🗑️</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function removeFromWishlist(index) {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    wishlist.splice(index, 1);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadWishlist();
    showToast("Removed from wishlist");
}

function moveToCart(index) {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const item = wishlist[index];
    addToCart(item.id, item.name, item.price, item.image);
    removeFromWishlist(index);
}

loadWishlist();