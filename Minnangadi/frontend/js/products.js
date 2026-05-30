let allProducts = [];

// ─────────────────────────────────────────
// LOAD PRODUCTS FROM BACKEND
// ─────────────────────────────────────────
async function loadProducts() {
    try {
        const response = await fetch('/products/');
        const products = await response.json();
        allProducts = products;
        displayProducts(products);
    } catch (error) {
        const container = document.getElementById('products-container');
        if (container) {
            container.innerHTML = `
                <div class="col-span-full text-center py-10">
                    <p class="text-red-500 text-lg font-medium">⚠️ Could not load products. Make sure the backend is running.</p>
                </div>
            `;
        }
    }
}

// ─────────────────────────────────────────
// DISPLAY PRODUCTS
// ─────────────────────────────────────────
function displayProducts(products) {
    const container = document.getElementById('products-container');
    if (!container) return;

    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-16">
                <div class="text-6xl mb-4">😢</div>
                <h2 class="text-2xl font-bold dark:text-white">No Products Found</h2>
            </div>
        `;
        return;
    }

    products.forEach(product => {
        const stars = '⭐'.repeat(Math.round(product.rating || 0));
        container.innerHTML += `
        <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all border dark:border-gray-800 group flex flex-col">
            <div class="relative overflow-hidden cursor-pointer" onclick="openProductDetails(${product.id})">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                    onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'"
                >
                <span class="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    ${product.category}
                </span>
            </div>
            <div class="p-4 flex flex-col flex-1">
                <h3 class="text-base font-semibold mb-1 dark:text-white line-clamp-2 cursor-pointer hover:text-blue-500 transition" onclick="openProductDetails(${product.id})">${product.name}</h3>
                <p class="text-yellow-500 text-sm mb-2">${stars} <span class="text-gray-400 dark:text-gray-500">(${product.rating})</span></p>
                <p class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4 mt-auto">₹${product.price.toLocaleString()}</p>
                <div class="flex gap-2">
                    <button
                        onclick="addToWishlist(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')"
                        class="flex-shrink-0 bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 w-10 h-10 rounded-xl hover:bg-pink-100 dark:hover:bg-pink-900/60 transition flex items-center justify-center text-lg"
                        title="Add to Wishlist"
                    >❤️</button>
                    <button
                        onclick="addToCart(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')"
                        class="flex-1 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition font-medium text-sm"
                    >Add to Cart</button>
                </div>
            </div>
        </div>
        `;
    });
}

// ─────────────────────────────────────────
// PRODUCT DETAILS MODAL
// ─────────────────────────────────────────
function openProductDetails(id) {
    const product = allProducts.find(p => p.id === id);
    if (!product) return;
    
    let modal = document.getElementById('product-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'product-modal';
        modal.className = 'fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4 opacity-0 transition-opacity duration-300 pointer-events-none';
        document.body.appendChild(modal);
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeProductDetails();
        });
    }
    
    const stars = '⭐'.repeat(Math.round(product.rating || 0));
    const description = product.description || `Detailed information about ${product.name} will be available soon. Experience the best quality and premium features with this product from மின்னங்காடி.`;

    modal.innerHTML = `
        <div class="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col md:flex-row transform scale-95 transition-transform duration-300" id="modal-content">
            <div class="md:w-1/2 relative bg-gray-50 dark:bg-gray-800">
                <img src="${product.image}" alt="${product.name}" class="w-full h-72 md:h-full object-cover" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                <button onclick="closeProductDetails()" class="absolute top-4 left-4 bg-white/50 hover:bg-white/80 dark:bg-black/50 dark:hover:bg-black/80 rounded-full w-8 h-8 flex items-center justify-center backdrop-blur text-gray-800 dark:text-white md:hidden">✕</button>
            </div>
            <div class="md:w-1/2 p-6 md:p-8 flex flex-col">
                <div class="flex justify-between items-start mb-3">
                    <span class="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">${product.category}</span>
                    <button onclick="closeProductDetails()" class="hidden md:flex text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition">✕</button>
                </div>
                <h2 class="text-2xl font-bold dark:text-white mb-3">${product.name}</h2>
                <div class="flex items-center gap-2 mb-4">
                    <p class="text-yellow-500 text-sm">${stars}</p>
                    <span class="text-gray-400 dark:text-gray-500 text-sm">(${product.rating} Rating)</span>
                </div>
                <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-8 flex-1">${description}</p>
                <div class="mt-auto">
                    <p class="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mb-5">₹${product.price.toLocaleString()}</p>
                    <div class="flex gap-3">
                        <button onclick="addToWishlist(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')" class="flex-shrink-0 bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 w-12 h-12 rounded-xl hover:bg-pink-100 dark:hover:bg-pink-900/60 transition flex items-center justify-center text-xl" title="Add to Wishlist">❤️</button>
                        <button onclick="addToCart(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}'); closeProductDetails();" class="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-bold text-lg shadow-lg shadow-blue-600/30">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Show modal
    modal.classList.remove('opacity-0', 'pointer-events-none');
    setTimeout(() => {
        const content = document.getElementById('modal-content');
        if(content) {
            content.classList.remove('scale-95');
            content.classList.add('scale-100');
        }
    }, 10);
}

function closeProductDetails() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        const content = document.getElementById('modal-content');
        if(content) {
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
        }
        modal.classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => modal.remove(), 300);
    }
}

// ─────────────────────────────────────────
// SEARCH
// ─────────────────────────────────────────
const searchInput = document.getElementById("search-input");
if (searchInput) {
    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase();
        const filtered = allProducts.filter(p => p.name.toLowerCase().includes(searchText));
        displayProducts(filtered);
    });
}

// ─────────────────────────────────────────
// FILTER BY CATEGORY
// ─────────────────────────────────────────
function filterProducts(category) {
    document.getElementById('products-container')?.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (category === "All") {
        displayProducts(allProducts);
    } else {
        displayProducts(allProducts.filter(p => p.category === category));
    }

    // Highlight active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active-filter', btn.dataset.category === category);
    });
}

// ─────────────────────────────────────────
// INIT
// ─────────────────────────────────────────
loadProducts();