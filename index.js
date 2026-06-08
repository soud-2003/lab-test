function loadWeather() {

    document.getElementById("weather").textContent = "...";

    fetch("https://api.open-meteo.com/v1/forecast?latitude=-6.16&longitude=39.19&current_weather=true")
    .then(response => response.json())
    .then(data => {
        document.getElementById("weather").textContent =
            data.current_weather.temperature + " °C";
    })
    .catch(() => {
        document.getElementById("weather").textContent = "—";
    });
}

function loadExchange() {

    document.getElementById("exchange").textContent = "...";

    fetch("https://open.er-api.com/v6/latest/USD")
    .then(response => response.json())
    .then(data => {
        document.getElementById("exchange").textContent =
            data.rates.TZS;
    })
    .catch(() => {
        document.getElementById("exchange").textContent = "—";
    });
}

function loadPopulation() {

    document.getElementById("population").textContent = "...";

    fetch("https://restcountries.com/v3.1/name/tanzania")
    .then(response => response.json())
    .then(data => {
        document.getElementById("population").textContent =
            data[0].population.toLocaleString();
    })
    .catch(() => {
        document.getElementById("population").textContent = "—";
    });
}

function loadAdvice() {

    document.getElementById("advice").textContent = "...";

    fetch("https://api.adviceslip.com/advice")
    .then(response => response.json())
    .then(data => {
        document.getElementById("advice").textContent =
            data.slip.advice;
    })
    .catch(() => {
        document.getElementById("advice").textContent = "—";
    });
}

function refreshAll() {
    loadWeather();
    loadExchange();
    loadPopulation();
    loadAdvice();
}

window.onload = refreshAll;

document
.getElementById("refreshBtn")
.addEventListener("click", refreshAll);

