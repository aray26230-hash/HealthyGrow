// // =======================================
// // HealthyGrow Login JavaScript
// // =======================================

// // Load saved email if Remember Me was checked
// window.onload = function () {

//     let savedEmail = localStorage.getItem("rememberEmail");

//     if (savedEmail) {
//         document.getElementById("email").value = savedEmail;
//         document.getElementById("remember").checked = true;
//     }

// };

// // Login Form
// document.getElementById("loginForm").addEventListener("submit", function (event) {

//     event.preventDefault();

//     let email = document.getElementById("email").value.trim();
//     let password = document.getElementById("password").value.trim();
//     let remember = document.getElementById("remember").checked;

//     // Empty Validation
//     if (email === "" || password === "") {
//         alert("Please fill in all fields.");
//         return;
//     }

//     // Email Validation
//     let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

//     if (!emailPattern.test(email)) {
//         alert("Please enter a valid email address.");
//         return;
//     }

//     // Get registered user
//     let savedUser = JSON.parse(localStorage.getItem("healthyGrowUser"));

//     if (!savedUser) {
//         alert("No account found. Please sign up first.");
//         return;
//     }

//     // Check Email & Password
//     if (email !== savedUser.email || password !== savedUser.password) {
//         alert("Invalid Email or Password.");
//         return;
//     }

//     // Remember Me
//     if (remember) {
//         localStorage.setItem("rememberEmail", email);
//     } else {
//         localStorage.removeItem("rememberEmail");
//     }

//     // Save Logged In User
//     localStorage.setItem("loggedInUser", JSON.stringify(savedUser));

//     alert("Login Successful!");

//     // Redirect
//     window.location.href = "dashboard.html";

// });
// =======================================
// HealthyGrow Login JavaScript
// =======================================

// Load Remembered Email
window.onload = function () {

    let savedEmail = localStorage.getItem("rememberEmail");

    if (savedEmail) {

        document.getElementById("email").value = savedEmail;
        document.getElementById("remember").checked = true;

    }

};


// =======================================
// Normal Login
// =======================================

document.getElementById("loginForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let remember = document.getElementById("remember").checked;

    // Empty Validation
    if (email === "" || password === "") {

        alert("Please fill in all fields.");
        return;

    }

    // Email Validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");
        return;

    }

    // Get Registered User
    let savedUser = JSON.parse(localStorage.getItem("healthyGrowUser"));

    if (!savedUser) {

        alert("No account found. Please sign up first.");
        window.location.href = "signup.html";
        return;

    }

    // Check Login Details
    if (email !== savedUser.email || password !== savedUser.password) {

        alert("Invalid Email or Password.");
        return;

    }

    // Remember Me
    if (remember) {

        localStorage.setItem("rememberEmail", email);

    } else {

        localStorage.removeItem("rememberEmail");

    }

    // Save Logged In User
    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(savedUser)
    );

    alert("Login Successful!");

    window.location.href = "dashboard.html";

});


// =======================================
// Fake Google Login
// =======================================

function googleLogin() {

    let savedUser = JSON.parse(localStorage.getItem("healthyGrowUser"));

    if (savedUser) {

        // Login with registered account

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(savedUser)
        );

    } else {

        // Demo Account

        const demoUser = {

            fullName: "Akash Ray",
            email: "akashray@gmail.com",
            phone: "9876543210",
            childName: "Healthy Child",
            childAge: "8 Years",
            password: "123456"

        };

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(demoUser)
        );

    }

    alert("Google Login Successful!");

    window.location.href = "dashboard.html";

}