console.log("மின்னங்காடி Started 🚀");

// ─────────────────────────────────────────
// SECURITY: PREVENT DIRECT URL ACCESS
// ─────────────────────────────────────────
(function protectDirectAccess() {
    const path = window.location.pathname;
    const allowedPaths = ['/', '/index', '/index.html', '/login', '/login.html', '/register', '/register.html'];
    
    if (!allowedPaths.includes(path)) {
        if (!document.referrer || !document.referrer.startsWith(window.location.origin)) {
            console.warn("Direct URL access blocked for security.");
            window.location.replace('/');
        }
    }
})();

// ─────────────────────────────────────────
// CART BADGE
// ─────────────────────────────────────────
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const badges = document.querySelectorAll(".cart-badge");
    badges.forEach(badge => {
        badge.textContent = totalQty;
        badge.style.display = totalQty > 0 ? "inline-flex" : "none";
    });
}

// ─────────────────────────────────────────
// ADD TO CART
// ─────────────────────────────────────────
function addToCart(productId, productName, productPrice, productImage) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if already in cart → increment quantity
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();

    showToast(`${productName} added to cart 🛒`);
}

// ─────────────────────────────────────────
// ADD TO WISHLIST
// ─────────────────────────────────────────
function addToWishlist(id, name, price, image) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const alreadyExists = wishlist.some(item => item.id === id);
    if (alreadyExists) {
        showToast(`${name} is already in your wishlist ❤️`);
        return;
    }

    wishlist.push({ id, name, price, image });
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    showToast(`${name} added to wishlist ❤️`);
}

// ─────────────────────────────────────────
// TOAST NOTIFICATION (replaces alert)
// ─────────────────────────────────────────
function showToast(message) {
    // Remove existing toast
    const existing = document.getElementById("toast-notification");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "toast-notification";
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #1e40af;
        color: white;
        padding: 14px 22px;
        border-radius: 12px;
        font-family: 'Poppins', sans-serif;
        font-size: 15px;
        font-weight: 500;
        box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ─────────────────────────────────────────
// USER SESSION — Navbar
// ─────────────────────────────────────────
function updateNavUser() {
    const user = JSON.parse(localStorage.getItem("user"));
    const loginLink = document.getElementById("nav-login-link");
    const userDisplay = document.getElementById("nav-user-display");
    const userNameEl = document.getElementById("nav-user-name");
    const logoutBtn = document.getElementById("nav-logout-btn");

    if (!loginLink && !userDisplay) return; // navbar not present

    if (user) {
        if (loginLink) loginLink.style.display = "none";
        if (userDisplay) userDisplay.style.display = "flex";
        if (userNameEl) userNameEl.textContent = user.name;

        // Add premium Admin Panel button if the user is the admin
        if (user.email === "admin@minnangadi.com") {
            let adminBtn = document.getElementById("nav-admin-btn");
            if (!adminBtn) {
                adminBtn = document.createElement("a");
                adminBtn.id = "nav-admin-btn";
                adminBtn.href = "./admin.html";
                adminBtn.className = "bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1.5 rounded-lg font-semibold transition shadow-md shadow-purple-600/20";
                adminBtn.innerHTML = "🔑 Admin Panel";
                userDisplay.insertBefore(adminBtn, userNameEl.parentNode);
            }

            // Mobile menu admin link
            const mobileMenu = document.getElementById("mobile-menu");
            if (mobileMenu) {
                let mobileAdminBtn = document.getElementById("mobile-admin-btn");
                if (!mobileAdminBtn) {
                    mobileAdminBtn = document.createElement("a");
                    mobileAdminBtn.id = "mobile-admin-btn";
                    mobileAdminBtn.href = "./admin.html";
                    mobileAdminBtn.className = "bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-center font-semibold transition";
                    mobileAdminBtn.innerHTML = "🔑 Admin Panel";
                    mobileMenu.appendChild(mobileAdminBtn);
                }
            }
        } else {
            const adminBtn = document.getElementById("nav-admin-btn");
            if (adminBtn) adminBtn.remove();
            const mobileAdminBtn = document.getElementById("mobile-admin-btn");
            if (mobileAdminBtn) mobileAdminBtn.remove();
        }
    } else {
        if (loginLink) loginLink.style.display = "inline-flex";
        if (userDisplay) userDisplay.style.display = "none";
        const adminBtn = document.getElementById("nav-admin-btn");
        if (adminBtn) adminBtn.remove();
        const mobileAdminBtn = document.getElementById("mobile-admin-btn");
        if (mobileAdminBtn) mobileAdminBtn.remove();
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("user");
            window.location.reload();
        });
    }
}

// ─────────────────────────────────────────
// MOBILE MENU
// ─────────────────────────────────────────
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
        mobileMenu.classList.toggle("flex");
    });
}

// ─────────────────────────────────────────
// DARK MODE
// ─────────────────────────────────────────
const themeToggles = document.querySelectorAll("#theme-toggle, .theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
    themeToggles.forEach(toggle => {
        if (toggle.innerHTML.includes("Dark Mode")) {
            toggle.innerHTML = "☀️ Light Mode";
        } else {
            toggle.innerText = "☀️";
        }
    });
}

themeToggles.forEach(themeToggle => {
    themeToggle.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
        const isDark = document.documentElement.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        
        themeToggles.forEach(toggle => {
            if (toggle.innerHTML.includes("Mode")) {
                toggle.innerHTML = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
            } else {
                toggle.innerText = isDark ? "☀️" : "🌙";
            }
        });
    });
});

// ─────────────────────────────────────────
// INIT
// ─────────────────────────────────────────
updateCartBadge();
updateNavUser();