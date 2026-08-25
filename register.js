import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";


const registerForm =
    document.getElementById("registerForm");


registerForm.addEventListener("submit", async function(e) {

    e.preventDefault();


    const name =
        document.getElementById("registerName")
        .value
        .trim();


    const email =
        document.getElementById("registerEmail")
        .value
        .trim();


    const password =
        document.getElementById("registerPassword")
        .value;


    const confirmPassword =
        document.getElementById("confirmPassword")
        .value;


    // Check password match

    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;

    }


    // Check password length

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;

    }


    try {

        // Create Firebase account

        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );


        // Save user's name in Firebase

        await updateProfile(
            userCredential.user,
            {
                displayName: name
            }
        );


        alert("Account created successfully!");


        // Go to home page

        window.location.href = "home.html";


    }

    catch (error) {

        console.error(error);


        if (error.code === "auth/email-already-in-use") {

            alert(
                "This email is already registered. Please login."
            );

        }

        else if (error.code === "auth/invalid-email") {

            alert(
                "Please enter a valid email address."
            );

        }

        else if (error.code === "auth/weak-password") {

            alert(
                "Password is too weak. Use at least 6 characters."
            );

        }

        else {

            alert(
                "Registration failed. Please try again."
            );

        }

    }

});