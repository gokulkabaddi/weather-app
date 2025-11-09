import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());

// Serve frontend static files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../public")));

// Weather API endpoint
app.get("/weather", async (req, res) => {
  const city = req.query.q;
  const apiKey = "cad52a2c9695198c2fd49ea9ef577cd1"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      return res.status(404).json({ error: "City not found" });
    }

    res.json({
      city: data.name,
      country: data.sys.country,
      coordinates: data.coord,
      weather: data.weather,
      main: data.main,
      wind: data.wind,
      clouds: data.clouds,
      visibility: data.visibility,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

// Fallback: serve frontend for all other routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
