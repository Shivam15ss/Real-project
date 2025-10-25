const apiKey = "b698649100fc46dcb9e62811251709"; 
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

const weatherIcon = document.querySelector(".weather-icon");
const temp = document.querySelector(".temp");
const city = document.querySelector(".city");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");

async function checkWeather(cityName) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    const current = data.current;

    // Update UI
    city.textContent = data.location.name;
    temp.textContent = `${current.temp_c}°C`;
    humidity.textContent = `${current.humidity}%`;
    wind.textContent = `${current.wind_kph} km/h`;

    // Change icon based on condition
    weatherIcon.src = `https:${current.condition.icon}`;

    document.querySelector(".weather").style.display = "flex";
  } catch (error) {
    alert(error.message);
  }
}

searchBtn.addEventListener("click", () => {
  const cityName = searchBox.value.trim();
  if (cityName) {
    checkWeather(cityName);
  }
});


