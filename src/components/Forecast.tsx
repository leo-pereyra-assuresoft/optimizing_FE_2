import {useMemo } from "react"
import type { WeatherResult } from "../types/weather-result";
import { DayCard } from "./DayCard";
import { OVERSIZED_TEXT_GALLERY } from "../constants/oversized-text-gallery";
import React from "react";

interface ForecastProps {
  weather: WeatherResult | null;
}

const Forecast = React.memo(({ weather }: ForecastProps) => {
  const forecastList = useMemo(() => {
    if (!weather?.daily) return null;
  
    return weather.daily.time.map((day, index) => ({
      day,
      min: weather.daily?.temperature_2m_min[index],
      max: weather.daily?.temperature_2m_max[index],
      noise: OVERSIZED_TEXT_GALLERY[index % OVERSIZED_TEXT_GALLERY.length],
    }));
  }, [weather]);
  return (
    <div className="forecast">
      {
        forecastList?.map((item) => (
            <DayCard
              key={item.day}
              day={item.day}
              min={item.min}
              max={item.max}
              noise={item.noise}
            />
          )) ?? <p>Sin datos cargados</p>}
    </div>
  )
});
export default Forecast;