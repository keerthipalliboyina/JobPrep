import { auth, db, createUserWithEmailAndPassword, updateProfile, doc, setDoc, serverTimestamp } from "./firebase.js";
import { initAuthGuard } from "./auth-guard.js";

// Redirect if already logged in
initAuthGuard({
    requireAuth: false,
    redirectIfAuth: true
});

const registerForm = document.getElementById("registerForm");
const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const confirmPassword = document.getElementById("confirmPassword");
const submitBtn = document.getElementById("registerSubmitBtn");
const btnText = document.getElementById("btnText");
const alertBox = document.getElementById("alertBox");

function showAlert(message, type = "error") {
    alertBox.textContent = message;
    alertBox.style.display = "block";
    if (type === "error") {
        alertBox.style.background = "#fef2f2";
        alertBox.style.color = "#b91c1c";
        alertBox.style.border = "1px solid #fecaca";
    } else {
        alertBox.style.background = "#f0fdf4";
        alertBox.style.color = "#15803d";
        alertBox.style.border = "1px solid #bbf7d0";
    }
    alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function clearAlert() {
    alertBox.textContent = "";
    alertBox.style.display = "none";
}

registerForm.addEventListener("submit", async function(e) {
    e.preventDefault();
    clearAlert();

    const name = registerName.value.trim();
    const email = registerEmail.value.trim();
    const password = registerPassword.value;
    const confirm = confirmPassword.value;

    if (!name || !email || !password || !confirm) {
        showAlert("Please fill in all fields.");
        return;
    }

    if (password !== confirm) {
        showAlert("Passwords do not match. Please re-enter.");
        return;
    }

    if (password.length < 6) {
        showAlert("Password must contain at least 6 characters.");
        return;
    }

    submitBtn.disabled = true;
    btnText.textContent = "Creating Account...";

    try {
        // 1. Create Firebase Auth user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Update display name in Firebase Auth
        await updateProfile(user, {
            displayName: name
        });

        // 3. Initialize Firestore profile document
        try {
            const userDocRef = doc(db, "users", user.uid);
            await setDoc(userDocRef, {
                uid: user.uid,
                name: name,
                email: email,
                photoURL: "",
                college: "",
                branch: "",
                year: "",
                cgpa: "",
                skills: "",
                company: "",
                role: "",
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
        } catch (dbErr) {
            console.warn("Could not create Firestore doc immediately:", dbErr);
        }

        showAlert("Account created successfully! Redirecting...", "success");
        setTimeout(() => {
            window.location.replace("home.html");
        }, 500);

    } catch (error) {
        console.error("Registration Error:", error);
        submitBtn.disabled = false;
        btnText.textContent = "Create Account";

        let errorMsg = "Registration failed. Please try again.";
        if (error.code === "auth/email-already-in-use") {
            errorMsg = "This email is already registered. Please login.";
        } else if (error.code === "auth/invalid-email") {
            errorMsg = "Please enter a valid email address.";
        } else if (error.code === "auth/weak-password") {
            errorMsg = "Password is too weak. Please use at least 6 characters.";
        } else if (error.code === "auth/network-request-failed") {
            errorMsg = "Network error. Please check your internet connection.";
        }

        showAlert(errorMsg, "error");
    }
});