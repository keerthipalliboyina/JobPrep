import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";


const loginForm = document.getElementById("loginForm");


loginForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const email =
        document.getElementById("loginEmail")
        .value
        .trim();

    const password =
        document.getElementById("loginPassword")
        .value;


    try {

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Login Successful!");

        window.location.href = "home.html";

    }

    catch(error) {

        console.error(error);

        if (
            error.code === "auth/invalid-credential"
        ) {

            alert("Invalid email or password.");

        }

        else if (
            error.code === "auth/user-not-found"
        ) {

            alert("No account found with this email.");

        }

        else if (
            error.code === "auth/wrong-password"
        ) {

            alert("Incorrect password.");

        }

        else {

            alert(
                "Login failed. Please check your details."
            );

        }

    }

});