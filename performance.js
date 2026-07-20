// =======================================
// HealthyGrow Performance JavaScript
// =======================================

// Calculate Performance
function calculatePerformance() {

    let exercise = Number(document.getElementById("exerciseDays").value);
    let water = Number(document.getElementById("waterDays").value);
    let sleep = Number(document.getElementById("sleepDays").value);

    // Validation
    if (
        exercise < 0 || exercise > 7 ||
        water < 0 || water > 7 ||
        sleep < 0 || sleep > 7
    ) {

        alert("Please enter values between 0 and 7.");
        return;

    }

    let total = exercise + water + sleep;

    let percentage = (total / 21) * 100;

    document.getElementById("score").innerHTML =
        percentage.toFixed(1) + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    let level = "";
    let message = "";

    if (percentage >= 90) {

        level = "Excellent";
        message = "🏆 Outstanding! Keep maintaining your healthy routine.";

    }
    else if (percentage >= 75) {

        level = "Good";
        message = "😊 Great job! You're doing well.";

    }
    else if (percentage >= 50) {

        level = "Average";
        message = "🙂 You're on the right path. Stay consistent.";

    }
    else {

        level = "Needs Improvement";
        message = "💪 Don't give up. Every healthy habit counts.";

    }

    document.getElementById("level").innerHTML = level;
    document.getElementById("message").innerHTML = message;

}

// Reset Performance
function resetPerformance() {

    document.getElementById("exerciseDays").value = "";
    document.getElementById("waterDays").value = "";
    document.getElementById("sleepDays").value = "";

    document.getElementById("score").innerHTML = "0%";
    document.getElementById("level").innerHTML = "-";
    document.getElementById("message").innerHTML = "";

    document.getElementById("progressFill").style.width = "0%";

}

// Welcome Message
window.onload = function () {

    document.getElementById("message").innerHTML =
        "Track your weekly healthy habits to see your performance.";

};