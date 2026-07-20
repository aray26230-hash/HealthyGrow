// // =======================================
// // HealthyGrow Signup JavaScript
// // =======================================

// document.getElementById("signupForm").addEventListener("submit", function(event) {

//     event.preventDefault();

//     let fullName = document.getElementById("fullName").value.trim();
//     let email = document.getElementById("email").value.trim();
//     let password = document.getElementById("password").value;
//     let confirmPassword = document.getElementById("confirmPassword").value;
//     let terms = document.getElementById("terms").checked;

//     // Name Validation
//     if (fullName === "") {
//         alert("Please enter your full name.");
//         return;
//     }

//     // Email Validation
//     let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

//     if (!emailPattern.test(email)) {
//         alert("Please enter a valid email address.");
//         return;
//     }

//     // Password Length
//     if (password.length < 6) {
//         alert("Password must be at least 6 characters long.");
//         return;
//     }

//     // Confirm Password
//     if (password !== confirmPassword) {
//         alert("Passwords do not match.");
//         return;
//     }

//     // Terms & Conditions
//     if (!terms) {
//         alert("Please accept the Terms & Conditions.");
//         return;
//     }

//     // Save user data (Frontend Demo)
//     let user = {
//         fullName: fullName,
//         email: email,
//         password: password
//     };

//     localStorage.setItem("healthyGrowUser", JSON.stringify(user));

//     alert("Account created successfully!");

//     // Redirect to Login Page
//     window.location.href = "login.html";

// });
// =======================================
// HealthyGrow Signup JavaScript
// =======================================

// Get Signup Form
const signupForm = document.getElementById("signupForm");

// Run only if form exists
if (signupForm) {

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // ==========================
        // Get Form Values
        // ==========================

        let fullName = document.getElementById("fullName").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let childName = document.getElementById("childName").value.trim();
        let childAge = document.getElementById("childAge").value;

        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        let terms = document.getElementById("terms").checked;

        // ==========================
        // Validation
        // ==========================

        if (
            fullName === "" ||
            email === "" ||
            phone === "" ||
            childName === "" ||
            childAge === "" ||
            password === "" ||
            confirmPassword === ""
        ) {

            alert("Please fill all fields.");
            return;

        }

        // Email Validation
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");
            return;

        }

        // Phone Validation
        if (phone.length < 10) {

            alert("Please enter a valid mobile number.");
            return;

        }

        // Password Length
        if (password.length < 6) {

            alert("Password must be at least 6 characters.");
            return;

        }

        // Password Match
        if (password !== confirmPassword) {

            alert("Passwords do not match.");
            return;

        }

        // Terms
        if (!terms) {

            alert("Please accept the Terms & Conditions.");
            return;

        }

        // ==========================
        // Save User
        // ==========================

        let user = {

            fullName: fullName,
            email: email,
            phone: phone,
            childName: childName,
            childAge: childAge,
            password: password

        };

        localStorage.setItem(
            "healthyGrowUser",
            JSON.stringify(user)
        );

        alert("🎉 Account created successfully!");

        // Redirect
        window.location.href = "login.html";

    });

}