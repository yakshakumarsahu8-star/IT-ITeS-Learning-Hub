
import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// SIGNUP
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const message = document.getElementById("authMessage");

    try {
        message.textContent = "Creating your account...";

        const result = await createUserWithEmailAndPassword(
            auth, email, password
        );

        await updateProfile(result.user, {
            displayName: name
        });

        message.textContent = "Account created successfully! Welcome, " + name;

        signupForm.reset();

    } catch (error) {
        message.textContent = getFriendlyError(error.code);
    }
});


// LOGIN
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("authMessage");

    try {
        message.textContent = "Signing in...";

        await signInWithEmailAndPassword(auth, email, password);

        message.textContent = "Login successful!";

        loginForm.reset();

    } catch (error) {
        message.textContent = getFriendlyError(error.code);
    }
});


// LOGIN STATUS
onAuthStateChanged(auth, (user) => {
    const status = document.getElementById("userStatus");
    const logoutBtn = document.getElementById("logoutBtn");

    if (user) {
        status.textContent = "Welcome, " + (user.displayName || user.email);
        logoutBtn.hidden = false;
    } else {
        status.textContent = "You are not logged in.";
        logoutBtn.hidden = true;
    }
});


// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", async () => {
    await signOut(auth);
    document.getElementById("authMessage").textContent = "You have logged out.";
});


// FRIENDLY ERROR MESSAGES
function getFriendlyError(code) {
    const errors = {
        "auth/email-already-in-use": "This email is already registered.",
        "auth/invalid-email": "Please enter a valid email.",
        "auth/weak-password": "Password must be at least 6 characters.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/too-many-requests": "Too many attempts. Please try later."
    };

    return errors[code] || "Something went wrong. Please try again.";
}
