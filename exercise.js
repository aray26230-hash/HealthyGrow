// =======================================
// HealthyGrow Exercise JavaScript
// =======================================

// Total Exercises Completed
let completedExercises = 0;

// Total Exercise Minutes
let totalMinutes = 0;

// Start Exercise
function startExercise(name, minutes){

    alert("🏃 Starting " + name + " Exercise!");

    completedExercises++;

    totalMinutes += minutes;

    updateDashboard();

}

// Update Dashboard
function updateDashboard(){

    let completed = document.getElementById("completedExercises");

    let minutes = document.getElementById("totalMinutes");

    if(completed){
        completed.innerHTML = completedExercises;
    }

    if(minutes){
        minutes.innerHTML = totalMinutes + " Minutes";
    }

}

// Daily Motivation
function showMotivation(){

    let quotes=[

        "💪 Keep moving and stay healthy!",

        "🏃 Every exercise makes you stronger.",

        "🌟 Small workouts lead to big results.",

        "❤️ Healthy body, healthy mind.",

        "🔥 Never stop improving yourself."

    ];

    let random=Math.floor(Math.random()*quotes.length);

    let quote=document.getElementById("exerciseQuote");

    if(quote){

        quote.innerHTML=quotes[random];

    }

}

// Reset Progress
function resetProgress(){

    completedExercises=0;

    totalMinutes=0;

    updateDashboard();

    alert("Exercise progress has been reset.");

}

// Page Load
window.onload=function(){

    updateDashboard();

    showMotivation();

};