// ==========================
// BMI CALCULATOR
// ==========================

function calculateBMI() {

    // Get Input Values
    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);

    // Validate Input
    if (height === "" || weight === "" || isNaN(height) || isNaN(weight)) {

        alert("Please enter both Height and Weight.");

        return;
    }

    if (height <= 0 || weight <= 0) {

        alert("Height and Weight must be greater than 0.");

        return;
    }

    // Convert Height into Meter
    let heightInMeter = height / 100;

    // BMI Formula
    let bmi = weight / (heightInMeter * heightInMeter);

    bmi = bmi.toFixed(2);

    // Display BMI
    document.getElementById("bmiValue").innerHTML = bmi;

    // BMI Category
    let status = "";
    let message = "";

    if (bmi < 18.5) {

        status = "Underweight";

        message = "You should eat a healthy balanced diet and consult a healthcare professional if needed.";

    }

    else if (bmi >= 18.5 && bmi < 25) {

        status = "Normal Weight";

        message = "Excellent! Keep maintaining your healthy lifestyle.";

    }

    else if (bmi >= 25 && bmi < 30) {

        status = "Overweight";

        message = "Try regular exercise and healthy eating habits.";

    }

    else {

        status = "Obese";

        message = "It is recommended to consult a doctor and follow a healthy fitness plan.";

    }

    document.getElementById("status").innerHTML = status;

    document.getElementById("message").innerHTML = message;

}