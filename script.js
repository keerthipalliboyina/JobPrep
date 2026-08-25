document.getElementById("getStarted").addEventListener("click", function (e) {

    e.preventDefault();

    const user = localStorage.getItem("user");
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!user) {

        // User has not registered
        window.location.href = "register.html";

    } else if (isLoggedIn === "true") {

        // Already logged in
        window.location.href = "home.html";

    } else {

        // Registered but not logged in
        window.location.href = "login.html";

    }

});