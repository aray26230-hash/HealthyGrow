// =======================================
// HealthyGrow Yoga JavaScript
// =======================================

// Total Yoga Poses Completed
let completedPoses = 0;

// Total Yoga Minutes
let totalYogaMinutes = 0;

// Start Yoga Session
function startYoga(poseName, minutes) {

    alert("🧘 Starting " + poseName + "...");

    completedPoses++;

    totalYogaMinutes += minutes;

    updateYogaProgress();

}

// Update Progress
function updateYogaProgress() {

    let poses = document.getElementById("completedPoses");
    let minutes = document.getElementById("totalYogaMinutes");

    if (poses) {
        poses.innerHTML = completedPoses;
    }

    if (minutes) {
        minutes.innerHTML = totalYogaMinutes + " Minutes";
    }

}

// Yoga Motivation
function showYogaQuote() {

    let quotes = [

        "🧘 Yoga brings harmony between body and mind.",

        "🌿 Breathe deeply and stay calm.",

        "💚 Every yoga pose makes you stronger.",

        "☀️ Practice yoga every day for a healthier life.",

        "✨ Peace begins with a deep breath."

    ];

    let random = Math.floor(Math.random() * quotes.length);

    let quote = document.getElementById("yogaQuote");

    if (quote) {
        quote.innerHTML = quotes[random];
    }

}

// Reset Progress
function resetYogaProgress() {

    completedPoses = 0;
    totalYogaMinutes = 0;

    updateYogaProgress();

    alert("Yoga progress has been reset.");

}

// Page Load
window.onload = function () {

    updateYogaProgress();

    showYogaQuote();

};