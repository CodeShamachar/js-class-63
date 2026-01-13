// 🔑 API key
const API_KEY = "d54b108e96c80d6717d844eba8dad9a6";

// 🌐 Base URL
const BASE_URL =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// 📌 HTML elements
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("btn");

const cityText = document.querySelector(".city");
const tempText = document.querySelector(".temp");
const humidityText = document.querySelector(".humidity");
const windText = document.querySelector(".wind");
const weatherIcon = document.querySelector(".weather-icon");
const weatherName = document.querySelector(".fillWeather");

// ☁️ Weather অনুযায়ী icon map
const icons = {
  Clouds: "img/clouds.png",
  Clear: "img/clear.png",
  Rain: "img/rain.png",
  Drizzle: "img/drizzle.png",
  Mist: "img/mist.png",
};

// 🌦️ Weather check function
async function getWeather(city) {
  if (city === "") {
    alert("City name লিখুন");
    return;
  }

  try {
    const response = await fetch(
      `${BASE_URL}${city}&appid=${API_KEY}`
    );

    const data = await response.json();

    // ❌ City না পাওয়া গেলে
    if (data.cod !== 200) {
      alert("City পাওয়া যায়নি!");
      return;
    }

    // ✅ Data show
    cityText.innerText = data.name;
    tempText.innerText = Math.round(data.main.temp) + "°C";
    humidityText.innerText = data.main.humidity + "%";
    windText.innerText = data.wind.speed + " Km/h";
    weatherName.innerText = data.weather[0].main;

    // 🌈 Icon set
    weatherIcon.src =
      icons[data.weather[0].main] || "img/clear.png";

  } catch (error) {
    alert("কিছু একটা সমস্যা হয়েছে!");
    console.log(error);
  }
}

// 🔘 Button click
searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});

// ⌨️ Enter key press
cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    getWeather(cityInput.value);
  }
});

// 🔄 Default city
getWeather("Dhaka");
