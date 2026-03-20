const axios = require("axios");

exports.getRainForecast = async (date) => {
  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/forecast",
    {
      params: {
        q: "São Paulo",
        appid: process.env.WEATHER_KEY,
        units: "metric"
      }
    }
  );

  const forecasts = response.data.list;

  const target = forecasts.find(f =>
    f.dt_txt.includes(date)
  );

  if (target && target.weather[0].main.toLowerCase().includes("rain")) {
    return "⚠️ Previsão de chuva!";
  }

  return "☀️ Sem chuva prevista";
};

