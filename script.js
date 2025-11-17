async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const apiKey = '75260fe5cebc37ddc04b356edb46ba74'; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      alert(data.message);
      return;
    }

    const weatherHTML = `
      <div class="weather-card" data-aos="fade-up">
        <h2>${data.name}, ${data.sys.country}</h2>
        <p><strong>${data.weather[0].main}</strong> - ${data.weather[0].description}</p>
        <p>🌡️ Temp: ${data.main.temp}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
      </div>
    `;

    const display = document.getElementById('weatherDisplay');
    display.insertAdjacentHTML('afterbegin', weatherHTML);
    AOS.refresh(); // Re-initialize animations
  } catch (error) {
    alert('Error fetching weather data.');
    console.error(error);
  }
}
