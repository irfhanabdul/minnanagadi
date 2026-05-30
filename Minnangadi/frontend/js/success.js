// ─────────────────────────────────────────
// ORDER SUCCESS PAGE
// ─────────────────────────────────────────

const orderDetails = document.getElementById("order-details");
const order = JSON.parse(localStorage.getItem("latestOrder"));

if (order && orderDetails) {
    const date = order.date
        ? new Date(order.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
        : 'N/A';

    const itemsList = (order.items || []).map(item =>
        `<li class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">${item.name} × ${item.quantity || 1}</span>
            <span class="font-medium dark:text-white">₹${(item.price * (item.quantity || 1)).toLocaleString()}</span>
        </li>`
    ).join('');

    orderDetails.innerHTML = `
        <div class="space-y-3">
            <div class="flex justify-between items-center">
                <span class="text-gray-500 dark:text-gray-400 text-sm">Order ID</span>
                <span class="font-bold dark:text-white">#${order.id || '—'}</span>
            </div>
            <div class="flex justify-between items-center">
                <span class="text-gray-500 dark:text-gray-400 text-sm">Date</span>
                <span class="font-medium dark:text-white">${date}</span>
            </div>
            <div class="flex justify-between items-center">
                <span class="text-gray-500 dark:text-gray-400 text-sm">Payment</span>
                <span class="font-medium dark:text-white">${order.paymentMethod}</span>
            </div>
            <hr class="dark:border-gray-700">
            <ul class="space-y-1">${itemsList}</ul>
            <hr class="dark:border-gray-700">
            <div class="flex justify-between items-center">
                <span class="font-bold dark:text-white">Total Paid</span>
                <span class="text-blue-600 dark:text-blue-400 font-extrabold text-lg">₹${(order.total || 0).toLocaleString()}</span>
            </div>
        </div>
    `;
} else if (orderDetails) {
    orderDetails.innerHTML = `<p class="text-gray-500 dark:text-gray-400 text-sm text-center">No order details found.</p>`;
}