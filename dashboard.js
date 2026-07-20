// // ================================
// // HEALTHYGROW DASHBOARD JAVASCRIPT
// // ================================

// // Greeting Message
// function logout() {

//     localStorage.removeItem("loggedInUser");

//     alert("Logged out successfully!");

//     window.location.href = "login.html";

// }
// function greeting() {

//     let hour = new Date().getHours();
//     let message = "";

//     if (hour < 12) {
//         message = "🌞 Good Morning!";
//     }
//     else if (hour < 17) {
//         message = "☀️ Good Afternoon!";
//     }
//     else {
//         message = "🌙 Good Evening!";
//     }

//     let greeting = document.getElementById("greeting");

//     if (greeting) {
//         greeting.innerHTML = message + " Welcome to HealthyGrow Dashboard";
//     }

// }

// // Current Date
// function currentDate() {

//     let today = new Date();

//     let options = {
//         weekday: "long",
//         year: "numeric",
//         month: "long",
//         day: "numeric"
//     };

//     let date = document.getElementById("currentDate");

//     if (date) {
//         date.innerHTML = today.toLocaleDateString("en-US", options);
//     }

// }

// // Progress Bar
// function updateProgress() {

//     let progress = 75; // Example Value

//     let bar = document.getElementById("progressFill");

//     if (bar) {
//         bar.style.width = progress + "%";
//         bar.innerHTML = progress + "%";
//     }

// }

// // Daily Motivation
// function motivation() {

//     let quotes = [

//         "💪 Every step makes you stronger.",

//         "🥗 Healthy habits begin today.",

//         "🏃 Exercise is the key to a healthy life.",

//         "😊 Stay active, stay happy.",

//         "🌟 Small progress is still progress."

//     ];

//     let random = Math.floor(Math.random() * quotes.length);

//     let quote = document.getElementById("quote");

//     if (quote) {
//         quote.innerHTML = quotes[random];
//     }

// }

// // Statistics
// function statistics() {

//     let exercise = document.getElementById("exercise");

//     let water = document.getElementById("water");

//     let sleep = document.getElementById("sleep");

//     let calories = document.getElementById("calories");

//     if (exercise) exercise.innerHTML = "45 Min";

//     if (water) water.innerHTML = "7 Glasses";

//     if (sleep) sleep.innerHTML = "8 Hours";

//     if (calories) calories.innerHTML = "1850 kcal";

// }

// // Load Dashboard
// window.onload = function () {

//     let user = JSON.parse(localStorage.getItem("loggedInUser"));

//     console.log(user);

//     if (user) {
//         document.getElementById("userName").innerHTML = user.fullName;
//         document.getElementById("childName").innerHTML = user.fullName;
//     }

//     greeting();
//     currentDate();
//     updateProgress();
//     motivation();
//     statistics();
// };
// ================================
// HEALTHYGROW DASHBOARD JAVASCRIPT
// ================================

// Logout Function
function logout() {

    // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Remove remembered user (optional)
    localStorage.removeItem("rememberUser");

    alert("Logged out successfully!");

    window.location.href = "login.html";

}

// Greeting Message
function greeting() {

    let hour = new Date().getHours();
    let message = "";

    if (hour < 12) {
        message = "🌞 Good Morning!";
    }
    else if (hour < 17) {
        message = "☀️ Good Afternoon!";
    }
    else {
        message = "🌙 Good Evening!";
    }

    let greeting = document.getElementById("greeting");

    if (greeting) {
        greeting.innerHTML = message + " Welcome to HealthyGrow Dashboard";
    }

}

// Current Date
function currentDate() {

    let today = new Date();

    let options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    let date = document.getElementById("currentDate");

    if (date) {
        date.innerHTML = today.toLocaleDateString("en-US", options);
    }

}

// Progress Bar
function updateProgress() {

    let progress = 75;

    let bar = document.getElementById("progressFill");

    if (bar) {
        bar.style.width = progress + "%";
        bar.innerHTML = progress + "%";
    }

}

// Daily Motivation
function motivation() {

    let quotes = [

        "💪 Every step makes you stronger.",

        "🥗 Healthy habits begin today.",

        "🏃 Exercise is the key to a healthy life.",

        "😊 Stay active, stay happy.",

        "🌟 Small progress is still progress."

    ];

    let random = Math.floor(Math.random() * quotes.length);

    let quote = document.getElementById("quote");

    if (quote) {
        quote.innerHTML = quotes[random];
    }

}

// Statistics
function statistics() {

    let exercise = document.getElementById("exercise");

    let water = document.getElementById("water");

    let sleep = document.getElementById("sleep");

    let calories = document.getElementById("calories");

    if (exercise) exercise.innerHTML = "45 Min";

    if (water) water.innerHTML = "7 Glasses";

    if (sleep) sleep.innerHTML = "8 Hours";

    if (calories) calories.innerHTML = "1850 kcal";

}

// ================================
// Load Dashboard
// ================================

window.onload = function () {

    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    console.log(user);

    if (!user) {

        alert("Please login first!");

        window.location.href = "login.html";
        return;

    }

    let userName = document.getElementById("userName");
    let childName = document.getElementById("childName");

    if (userName) {
        userName.innerHTML = user.fullName;
    }

    if (childName) {
        childName.innerHTML = user.childName || user.fullName;
    }

    greeting();
    currentDate();
    updateProgress();
    motivation();
    statistics();

}; //here i have made changes in the code to check if the user is logged in or not. If not logged in, it will redirect to login page.