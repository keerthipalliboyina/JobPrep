document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
        storedUser &&
        email === storedUser.email &&
        password === storedUser.password
    ) {

        // Store login status
        localStorage.setItem("isLoggedIn", "true");

        alert("Login Successful!");

        // Redirect to Home Dashboard
        window.location.href = "home.html";

    } else {

        alert("Invalid Email or Password!");

    }

});