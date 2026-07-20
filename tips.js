// =======================================
// HealthyGrow Tips JavaScript
// =======================================

// Health Tips
const healthTips = [

    "🥗 Eat fresh fruits and vegetables every day.",

    "💧 Drink at least 8 glasses of water daily.",

    "🏃 Exercise for at least 30 minutes.",

    "😴 Sleep for 8-10 hours every night.",

    "🍎 Avoid junk food and sugary drinks.",

    "🚴 Stay physically active every day.",

    "🧘 Practice yoga to improve flexibility.",

    "🪥 Brush your teeth twice a day.",

    "🧼 Wash your hands before meals.",

    "😊 Maintain a positive attitude every day."

];

// Healthy Habits
const habits = [

    "Wake up early.",

    "Drink water after waking up.",

    "Eat a healthy breakfast.",

    "Read for 20 minutes.",

    "Play outdoor games.",

    "Reduce screen time.",

    "Practice deep breathing.",

    "Help your parents with small tasks."

];

// Motivational Quotes
const quotes = [

    "Healthy children become healthy adults.",

    "Fitness is a journey, not a destination.",

    "Every healthy choice matters.",

    "Take care of your body. It's the only one you have.",

    "Small healthy habits create big results."

];

let tipIndex = 0;

// Show Tip
function showTip() {

    document.getElementById("tip").innerHTML =
        healthTips[tipIndex];

    tipIndex++;

    if (tipIndex >= healthTips.length) {

        tipIndex = 0;

    }

}

// Random Habit
function showHabit() {

    let random =
        Math.floor(Math.random() * habits.length);

    document.getElementById("habit").innerHTML =
        habits[random];

}

// Random Quote
function showQuote() {

    let random =
        Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerHTML =
        quotes[random];

}

// Refresh All
function refreshTips() {

    showTip();

    showHabit();

    showQuote();

}

// Page Load
window.onload = function () {

    refreshTips();

};

// Change Tip Automatically Every 8 Seconds
setInterval(showTip, 8000);