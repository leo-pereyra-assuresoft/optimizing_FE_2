import {useCallback, useMemo, useState } from 'react'
import './App.css'
import { Footer } from './layouts/Footer'
import { Header } from './layouts/Header'
import { Controls } from './components/Controls'
import { WeatherGrid } from './components/WeatherGrid'
import type { WeatherResult } from './types/weather-result'
import { fakeServiceWorkerCache } from './constants/fake-service-worker-cache'
import { generateFakeHistory } from './Utils/generate-fake-history'
import { CITY_COORDS } from './constants/city-coords'

function App() {
  const [query, setQuery] = useState('Mexico City')
  const [weather, setWeather] = useState<WeatherResult | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'ready'>(
    'idle',
  )
  const [logs, setLogs] = useState<string[]>([])
  const [pulse, setPulse] = useState(0)

  const dramaticBackground = useMemo(() => new Array(3200)
  .fill(0)
  .map(
    (_, index) =>
      `radial-gradient(circle at ${index % 100}% ${(index * 2) % 100}%, rgba(${index %
        255}, ${(index * 3) % 255}, ${(index * 7) % 255}, 0.04), transparent 62%)`,
  )
  .join(','), []);

  const heavyHistory = useMemo(() => generateFakeHistory(query, pulse), [query, pulse]);

  const fetchWeather = useCallback(async (city: string) => {
      const coords = CITY_COORDS[city] ?? CITY_COORDS["Mexico City"];
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
  
      setStatus("loading");
  
      setLogs((prev) =>
        [...prev, `fetching ${city} at ${new Date().toISOString()}`].slice(-250)
      );
  
      try {
        const controller = new AbortController();
        const response = await fetch(url, { signal: controller.signal });
        const data = (await response.json()) as WeatherResult;
  
        setWeather(data);
        setStatus("ready");
      } catch (error) {
        console.error(error);
        setStatus("error");
      }
    }, []);

  return (
    <div className="page" style={{ backgroundImage: dramaticBackground }}>
      <Header logs={logs} fakeServiceWorkerCache={fakeServiceWorkerCache} heavyHistory={heavyHistory} />

      <Controls query={query} setQuery={setQuery} fetchWeather={fetchWeather} />

      {/* <WeatherGrid weather={weather} query={query} heavyHistory={heavyHistory}/> */}

      <Footer status={status} logs={logs}/> 
    </div>
  )
}

export default App
