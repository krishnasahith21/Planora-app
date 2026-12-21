import { useState } from "react";
import { Weather as WeatherCard } from "../DashboardSections";
import PageHeading from "./PageHeading";

const forecasts = {
  Bali: {
    city: "Bali, Indonesia",
    temperature: "28°C",
    condition: "Partly Cloudy",
    days: [["Mon", "☀️", "29°C"], ["Tue", "🌤️", "30°C"], ["Wed", "☀️", "29°C"]],
  },
  Paris: {
    city: "Paris, France",
    temperature: "16°C",
    condition: "Light rain",
    days: [["Mon", "🌧️", "15°C"], ["Tue", "☁️", "17°C"], ["Wed", "🌤️", "18°C"]],
  },
  Dubai: {
    city: "Dubai, UAE",
    temperature: "34°C",
    condition: "Sunny",
    days: [["Mon", "☀️", "35°C"], ["Tue", "☀️", "36°C"], ["Wed", "🌤️", "34°C"]],
  },
  Tokyo: {
    city: "Tokyo, Japan",
    temperature: "21°C",
    condition: "Mostly clear",
    days: [["Mon", "🌤️", "22°C"], ["Tue", "☀️", "23°C"], ["Wed", "☁️", "20°C"]],
  },
};

export default function Weather() {
  const [selectedCity, setSelectedCity] = useState("Bali");
  const forecast = forecasts[selectedCity];

  return (
    <>
      <PageHeading
        title="Weather Updates"
        description="Check the forecast for your destination."
      />
      <label className="mb-4 inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm shadow-sm">
        Destination
        <select
          value={selectedCity}
          onChange={(event) => setSelectedCity(event.target.value)}
          className="bg-transparent font-semibold text-violet-700 outline-none"
        >
          {Object.keys(forecasts).map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </label>
      <div className="max-w-2xl">
        <WeatherCard
          city={forecast.city}
          temperature={forecast.temperature}
          condition={forecast.condition}
          forecast={forecast.days}
        />
      </div>
    </>
  );
}
