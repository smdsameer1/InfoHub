import axios from "axios";

export default async function handler(req, res) {
  try {
    const city = req.query.city || "London";
    // Uncomment and set WEATHER_KEY in Vercel env for real API
    /*
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${process.env.WEATHER_KEY}&units=metric`;
    const { data } = await axios.get(url);
    const payload = { temperature: data.main.temp, description: data.weather[0].description, city: data.name };
    */
    const payload = { temperature: 18.3, description: "few clouds", city };
    res.status(200).json(payload);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not fetch weather data." });
  }
}
