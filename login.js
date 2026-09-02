import { auth, signInWithEmailAndPassword, sendPasswordResetEmail } from "./firebase.js";
import { initAuthGuard } from "./auth-guard.js";

// Redirect to home if user is already logged in
initAuthGuard({
    requireAuth: false,
    redirectIfAuth: true
});

const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const submitBtn = document.getElementById("loginSubmitBtn");
const btnText = document.getElementById("btnText");
const alertBox = document.getElementById("alertBox");

// Forgot password modal elements
const forgotLink = document.getElementById("forgotPasswordLink");
const forgotModal = document.getElementById("forgotModal");
const closeForgotModal = document.getElementById("closeForgotModal");
const sendResetBtn = document.getElementById("sendResetBtn");
const resetEmail = document.getElementById("resetEmail");

function showAlert(message, type = "error") {
    alertBox.textContent = message;
    alertBox.className = `alert-box ${type}`;
    alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function clearAlert() {
    alertBox.textContent = "";
    alertBox.className = "alert-box";
}

loginForm.addEventListener("submit", async function(e) {
    e.preventDefault();
    clearAlert();

    const email = loginEmail.value.trim();
    const password = loginPassword.value;

    if (!email || !password) {
        showAlert("Please enter both email and password.");
        return;
    }

    // Set loading state
    submitBtn.disabled = true;
    btnText.textContent = "Signing In...";

    try {
        await signInWithEmailAndPassword(auth, email, password);
        showAlert("Login successful! Redirecting...", "success");
        setTimeout(() => {
            window.location.replace("home.html");
        }, 500);
    } catch (error) {
        console.error("Login Error:", error);
        submitBtn.disabled = false;
        btnText.textContent = "Sign In";

        let errorMsg = "Login failed. Please check your credentials and try again.";
        if (error.code === "auth/invalid-credential" || error.code === "auth/wrong-password") {
            errorMsg = "Invalid email or password. Please try again.";
        } else if (error.code === "auth/user-not-found") {
            errorMsg = "No account found with this email. Please register.";
        } else if (error.code === "auth/invalid-email") {
            errorMsg = "Please enter a valid email address.";
        } else if (error.code === "auth/too-many-requests") {
            errorMsg = "Too many failed attempts. Please reset your password or try again later.";
        } else if (error.code === "auth/network-request-failed") {
            errorMsg = "Network error. Please check your internet connection.";
        }

        showAlert(errorMsg, "error");
    }
});

// Forgot Password Modal Handlers
if (forgotLink && forgotModal) {
    forgotLink.onclick = (e) => {
        e.preventDefault();
        resetEmail.value = loginEmail.value.trim();
        forgotModal.style.display = "flex";
    };

    closeForgotModal.onclick = () => {
        forgotModal.style.display = "none";
    };

    window.onclick = (e) => {
        if (e.target === forgotModal) {
            forgotModal.style.display = "none";
        }
    };

    sendResetBtn.onclick = async () => {
        const email = resetEmail.value.trim();
        if (!email) {
            alert("Please enter your email address.");
            return;
        }

        sendResetBtn.disabled = true;
        sendResetBtn.textContent = "Sending...";

        try {
            await sendPasswordResetEmail(auth, email);
            alert("Password reset email sent! Check your inbox.");
            forgotModal.style.display = "none";
        } catch (error) {
            console.error("Reset Password Error:", error);
            alert("Failed to send reset email: " + (error.message || "Please check email address."));
        } finally {
            sendResetBtn.disabled = false;
            sendResetBtn.textContent = "Send Reset Link";
        }
    };
}