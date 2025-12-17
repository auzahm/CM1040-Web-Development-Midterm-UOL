const form = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityname');
const cityLabel = document.getElementById('city');
const tempLabel = document.getElementById('temperature');
const descLabel = document.getElementById('description');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  fetchWeather(cityInput.value);
});

async function fetchWeather(city) {
  cityLabel.textContent = '';
  tempLabel.textContent = '';
  descLabel.textContent = '';
  errorEl.hidden = true;
  loadingEl.hidden = false;

  try {
    const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${config.apiKey}&q=${city}`);
    if (!res.ok) throw new Error('City not found');
    const data = await res.json();

    cityLabel.textContent = `City: ${data.location.name}, ${data.location.country}`;
    tempLabel.textContent = `Temperature: ${data.current.temp_c}°C`;
    descLabel.textContent = `Weather: ${data.current.condition.text}`;
  } catch (err) {
    errorEl.textContent = `Error: ${err.message}`;
    errorEl.hidden = false;
  } finally {
    loadingEl.hidden = true;
  }
}
