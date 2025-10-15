async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const keyApi = '6219b2922c80a2a780c0342b6678aff2';
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${keyApi}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById('weatherResult').innerHTML = `<li>${error.message}</li>`;
  }
}

function displayWeather(data) {
  const { name, main, weather, wind } = data;

  document.getElementById('city').innerHTML = `<span class="icon"><img src="cityscape.png"></span>City: ${name}`;
  document.getElementById('temp').innerHTML = `<span class="icon"><img src="celsius.png"></span>Temparature: ${main.temp} °C`;
  document.getElementById('wind').innerHTML = `<span class="icon"><img src="wind-farm.png"></span>WindSpeed: ${wind.speed} m/s`;
  document.getElementById('weather').innerHTML = `<span class="icon"><img src="rain.png"></span>Weather: ${weather[0].description}`;
  document.getElementById('humidity').innerHTML = `<span class="icon"><img src="humidity.png"></span>Humidity: ${main.humidity}%`;
}