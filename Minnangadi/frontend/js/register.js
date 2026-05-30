// ─────────────────────────────────────────
// REGISTER PAGE LOGIC
// ─────────────────────────────────────────

// Preserve redirect query parameter for login link
const loginLink = document.querySelector("a[href='./login.html']");
if (loginLink) {
    const urlParams = new URLSearchParams(window.location.search);
    const redirect = urlParams.get("redirect");
    if (redirect) {
        loginLink.href = `./login.html?redirect=${encodeURIComponent(redirect)}`;
    }
}

const registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const submitBtn = registerForm.querySelector("button[type='submit']");

    if (!name || !email || !password) {
        showToast("⚠️ Please fill in all fields");
        return;
    }

    if (password.length < 6) {
        showToast("⚠️ Password must be at least 6 characters");
        return;
    }

    // Loading state
    submitBtn.textContent = "Registering...";
    submitBtn.disabled = true;

    try {
        const response = await fetch('/users/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            showToast("✅ Account created! Redirecting to login...");
            const urlParams = new URLSearchParams(window.location.search);
            const redirect = urlParams.get("redirect");
            const nextUrl = redirect ? `./login.html?redirect=${encodeURIComponent(redirect)}` : "./login.html";
            setTimeout(() => window.location.href = nextUrl, 1500);
        } else {
            showToast(`❌ ${data.error || "Registration failed"}`);
            submitBtn.textContent = "Register";
            submitBtn.disabled = false;
        }
    } catch (error) {
        console.error("Registration error:", error);
        showToast("❌ Cannot connect to server. Make sure backend is running.");
        submitBtn.textContent = "Register";
        submitBtn.disabled = false;
    }
});