const apiKey = "649db849970c5cbd384af15f8ad572f8"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherBox = document.getElementById("weatherBox");
const weatherIcon = document.getElementById("mainIcon");
const errorMsg = document.getElementById("errorMsg"); // NEW: Error element

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        // Show error, hide weather
        errorMsg.style.display = "flex"; // flex for proper icon alignment
        weatherBox.style.display = "none";
    } else {
        var data = await response.json();

        // Updating HTML
        document.getElementById("cityName").innerHTML = data.name;
        document.getElementById("tempText").innerHTML = Math.round(data.main.temp) + "°C";
        document.getElementById("humidityText").innerHTML = data.main.humidity + "%";
        document.getElementById("windText").innerHTML = data.wind.speed + " km/h";

        // Dynamic Icon Logic
        const condition = data.weather[0].main;
        if (condition == "Clouds") weatherIcon.src = "clouds.png";
        else if (condition == "Clear") weatherIcon.src = "clear.png";
        else if (condition == "Rain") weatherIcon.src = "rain.png";
        else if (condition == "Drizzle") weatherIcon.src = "drizzle.png";
        else if (condition == "Mist") weatherIcon.src = "mist.png";
        else if (condition == "Snow") weatherIcon.src = "snow.png";

        // Show weather, hide error
        weatherBox.style.display = "block";
        errorMsg.style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    if(searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});