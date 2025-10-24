function convertTemp() {
    const celsius = parseFloat(document.getElementById("celsius").value);
    if (!isNaN(celsius)) {
        const fahrenheit = (celsius * 9/5) + 32;
        document.getElementById("tempResult").innerText = `${celsius}°C = ${fahrenheit.toFixed(2)}°F`;
    } else {
        document.getElementById("tempResult").innerText = "Please enter a valid number.";
    }
}

function convertWeight() {
    const kg = parseFloat(document.getElementById("kg").value);
    if (!isNaN(kg)) {
        const pounds = kg * 2.20462;
        document.getElementById("weightResult").innerText = `${kg} kg = ${pounds.toFixed(2)} lbs`;
    } else {
        document.getElementById("weightResult").innerText = "Please enter a valid number.";
    }
}

function convertDistance() {
    const km = parseFloat(document.getElementById("km").value);
    if (!isNaN(km)) {
        const miles = km * 0.621371;
        document.getElementById("distanceResult").innerText = `${km} km = ${miles.toFixed(2)} miles`;
    } else {
        document.getElementById("distanceResult").innerText = "Please enter a valid number.";
    }
}