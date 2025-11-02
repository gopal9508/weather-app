let btn = document.querySelector("#weatherBtn");
btn.addEventListener("click", async () => {
  let city = document.getElementById("cityInput").value.trim();
  if (!city) {
    document.getElementById("weather").innerText = "Please enter a city name.";
    return;
  }

  let weatherData = await getWeather(city);
  document.getElementById("weather").innerText = weatherData;
});

let url = "https://api.openweathermap.org/data/2.5/weather";
let apiKey = "cb0340cf3530675292794068b616790b"; // 🔑 Replace with your OpenWeatherMap API key

async function getWeather(city) {
  try {
    let response = await axios.get(url, {
      params: {
        q: city,
        units: "metric",
        appid: apiKey
      }
    });

    let data = response.data;
    return `🌡️ Temperature: ${data.main.temp}°C
☁️ Condition: ${data.weather[0].description}
💨 Wind Speed: ${data.wind.speed} m/s`;
  } catch (error) {
    return "Error: Could not fetch weather. Please check the city name.";
  }
}
