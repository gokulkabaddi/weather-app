document.getElementById("searchBtn").addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  resultDiv.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(`/weather?q=${city}`);
    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    const sunrise = new Date((data.sunrise + data.timezone) * 1000).toUTCString();
    const sunset = new Date((data.sunset + data.timezone) * 1000).toUTCString();

    resultDiv.innerHTML = `
      <h2>${data.city}, ${data.country}</h2>
      <p><b>Coordinates:</b> Lat: ${data.coordinates.lat}, Lon: ${data.coordinates.lon}</p>
      <p><b>Weather:</b> ${data.weather[0].main} (${data.weather[0].description})</p>
      <p><b>Temperature:</b> ${data.main.temp}°C (Min: ${data.main.temp_min}°C, Max: ${data.main.temp_max}°C)</p>
      <p><b>Feels Like:</b> ${data.main.feels_like}°C</p>
      <p><b>Pressure:</b> ${data.main.pressure} hPa</p>
      <p><b>Humidity:</b> ${data.main.humidity}%</p>
      <p><b>Visibility:</b> ${data.visibility} meters</p>
      <p><b>Wind:</b> Speed: ${data.wind.speed} m/s, Direction: ${data.wind.deg}°</p>
      <p><b>Cloudiness:</b> ${data.clouds.all}%</p>
      <p><b>Sunrise:</b> ${sunrise}</p>
      <p><b>Sunset:</b> ${sunset}</p>
      <p><b>Timezone Offset:</b> ${data.timezone / 3600} hours</p>
    `;
  } catch (err) {
    resultDiv.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
});
