// ─────────────────────────────────────────
// LOGIN PAGE LOGIC
// ─────────────────────────────────────────

// Preserve redirect query parameter for register link
const registerLink = document.querySelector("a[href='./register.html']");
if (registerLink) {
    const urlParams = new URLSearchParams(window.location.search);
    const redirect = urlParams.get("redirect");
    if (redirect) {
        registerLink.href = `./register.html?redirect=${encodeURIComponent(redirect)}`;
    }
}

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const submitBtn = loginForm.querySelector("button[type='submit']");

    if (!email || !password) {
        showToast("⚠️ Please fill in all fields");
        return;
    }

    // Show loading state
    submitBtn.textContent = "Logging in...";
    submitBtn.disabled = true;

    try {
        const response = await fetch('/users/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Save full user object including email
            localStorage.setItem("user", JSON.stringify({
                name: data.user.name,
                email: data.user.email
            }));

            showToast("✅ Login successful! Redirecting...");
            const urlParams = new URLSearchParams(window.location.search);
            const redirectPage = urlParams.get("redirect") || "./index.html";
            setTimeout(() => window.location.href = redirectPage, 1200);
        } else {
            showToast(`❌ ${data.error || "Invalid credentials"}`);
            submitBtn.textContent = "Login";
            submitBtn.disabled = false;
        }
    } catch (error) {
        console.error("Login error:", error);
        showToast("❌ Cannot connect to server. Make sure backend is running.");
        submitBtn.textContent = "Login";
        submitBtn.disabled = false;
    }
});