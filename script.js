import { auth, onAuthStateChanged } from "./firebase.js";

let isAuthenticated = false;

onAuthStateChanged(auth, (user) => {
    isAuthenticated = !!user;
    const loginNavBtn = document.querySelector(".login-btn");
    if (loginNavBtn) {
        if (user) {
            loginNavBtn.textContent = "Dashboard";
            loginNavBtn.href = "home.html";
        } else {
            loginNavBtn.textContent = "Login";
            loginNavBtn.href = "login.html";
        }
    }
});

const getStartedBtn = document.getElementById("getStarted");
if (getStartedBtn) {
    getStartedBtn.addEventListener("click", function (e) {
        e.preventDefault();
        if (isAuthenticated) {
            window.location.href = "home.html";
        } else {
            window.location.href = "register.html";
        }
    });
}