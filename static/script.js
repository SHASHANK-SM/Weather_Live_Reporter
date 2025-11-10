
let weatherData = {};

function getWeather() {
    let city = document.getElementById("city").value;
    let resultDiv = document.getElementById("weather-result");

    if (city === "") {
        resultDiv.innerHTML = "Please enter a city name.";
        return;
    }

    fetch(`/get-weather?city=${city}`)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = data.error;
                weatherData = {};
            } else {
                weatherData = data;
                resultDiv.innerHTML = `
                    <h2>Weather in ${data.city}</h2>
                    <p><strong>Temperature:</strong> ${data.temperature}°C</p>
                    <p><strong>Description:</strong> ${data.description}</p>
                    <p><strong>Humidity:</strong> ${data.humidity}%</p>
                    <p><strong>Wind Speed:</strong> ${data.wind} m/s</p>
                `;
            }
        })
        .catch(error => {
            resultDiv.innerHTML = "Error fetching data.";
        });
}

function downloadReport() {
    if (!weatherData.city) {
        alert("Please fetch weather first!");
        return;
    }

    const content = `
Weather Report - ${weatherData.city}
------------------------------------
Temperature: ${weatherData.temperature}°C
Description: ${weatherData.description}
Humidity: ${weatherData.humidity}%
Wind Speed: ${weatherData.wind} m/s
`;

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${weatherData.city}_weather_report.txt`;
    link.click();
}
