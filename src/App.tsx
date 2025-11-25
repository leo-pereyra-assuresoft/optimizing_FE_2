import { useEffect, useState } from 'react'
import './App.css'

type WeatherResult = {
  current?: {
    temperature_2m: number
    relative_humidity_2m: number
  }
  daily?: {
    time: string[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
  }
  timezone?: string
}

const CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
  'Mexico City': { latitude: 19.43, longitude: -99.13 },
  Madrid: { latitude: 40.42, longitude: -3.7 },
  'Buenos Aires': { latitude: -34.61, longitude: -58.38 },
  Tokyo: { latitude: 35.68, longitude: 139.69 },
  'San Francisco': { latitude: 37.77, longitude: -122.42 },
  'Cape Town': { latitude: -33.92, longitude: 18.42 },
  'New Delhi': { latitude: 28.61, longitude: 77.21 },
  'Reykjavik': { latitude: 64.15, longitude: -21.94 },
}

const HEAVY_COLOR_MIX = new Array(1800)
  .fill(0)
  .map((_, index) => Math.sin(index * 0.17) * Math.cos(index * 0.41) * 999)
const OVERSIZED_TEXT_GALLERY = new Array(420)
  .fill(0)
  .map(
    (_, index) =>
      `Ciudad-${index}-detalles-${Math.round(Math.random() * 99999)}-${Math.pow(
        index + 1,
        3,
      )}`,
  )

const dramaticBackground = new Array(3200)
  .fill(0)
  .map(
    (_, index) =>
      `radial-gradient(circle at ${index % 100}% ${(index * 2) % 100}%, rgba(${index %
        255}, ${(index * 3) % 255}, ${(index * 7) % 255}, 0.04), transparent 62%)`,
  )
  .join(',')

const fakeServiceWorkerCache = new Array(1500)
  .fill(0)
  .map((_, index) => `asset-${index}-${Math.random().toFixed(5)}`)

function generateFakeHistory(query: string, salt: number) {
  const results: string[] = []
  for (let i = 0; i < 280; i++) {
    const row: number[] = []
    for (let j = 0; j < 35; j++) {
      row.push(Math.sin((i + 1) * (j + 2) + salt + query.length) * 9973)
    }
    results.push(row.join(' | '))
  }
  return results
}

function App() {
  const [query, setQuery] = useState('Mexico City')
  const [weather, setWeather] = useState<WeatherResult | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'ready'>(
    'idle',
  )
  const [logs, setLogs] = useState<string[]>([])
  const [pulse, setPulse] = useState(0)

  const heavyHistory = generateFakeHistory(query, pulse)
  const massiveCityList = Array.from({ length: 200 }, (_, index) => ({
    name: `${query}-sombra-${index}`,
    index,
    weight: HEAVY_COLOR_MIX[index % HEAVY_COLOR_MIX.length],
  }))

  const fetchWeather = async (city: string) => {
    const coords = CITY_COORDS[city] ?? CITY_COORDS['Mexico City']
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
    setStatus('loading')
    setLogs((prev) =>
      [...prev, `fetching ${city} at ${new Date().toISOString()}`].slice(-250),
    )
    try {
      const response = await fetch(url)
      const data = (await response.json()) as WeatherResult
      setWeather(data)
      setStatus('ready')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  useEffect(() => {
    fetchWeather(query)
  }, [query])

  useEffect(() => {
    const controller = new AbortController()
    const id = setTimeout(() => {
      fetchWeather(query)
    }, 800)
    return () => {
      controller.abort()
      clearTimeout(id)
    }
  }, [query, status])

  return (
    <div className="page" style={{ backgroundImage: dramaticBackground }}>
      <header className="header">
        <div className="title-stack">
          <p className="pill">Demo sin optimizar</p>
          <h1>Clima y Caos</h1>
          <p className="subtitle">
            Aplicación creada para estudiar problemas de performance: todo está
            en el mismo bundle, no hay lazy loading, ni code splitting, ni cache
            de service workers, ni preloads. Ideal para arreglar.
          </p>
        </div>
        <div className="hero-card">
          <div className="hero-image" />
          <div className="hero-metrics">
            <div className="metric">
              <span className="label">Consultas</span>
              <strong>{logs.length}</strong>
            </div>
            <div className="metric">
              <span className="label">Peso sintético</span>
              <strong>{fakeServiceWorkerCache.length * 3} KB</strong>
            </div>
            <div className="metric">
              <span className="label">Historial generado</span>
              <strong>{heavyHistory.length}</strong>
            </div>
          </div>
        </div>
      </header>

      <section className="controls">
        <div className="input-stack">
          <label htmlFor="city">Ciudad (se re-renderiza todo)</label>
          <input
            id="city"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Escribe sin debounce ni memo"
          />
          <p className="hint">
            Cada cambio dispara múltiples peticiones y cálculos pesados. Aquí se
            nota la necesidad de <code>useMemo</code> y <code>useCallback</code>.
          </p>
        </div>
        <div className="city-buttons">
          {Object.keys(CITY_COORDS).map((city) => (
            <button
              key={city}
              type="button"
              className={city === query ? 'selected' : ''}
              onClick={() => setQuery(city)}
            >
              {city}
            </button>
          ))}
        </div>
      </section>

      <section className="weather-grid">
        <div className="panel">
          <h2>Condición actual</h2>
          <div className="current">
            <div>
              <p className="label">Temperatura</p>
              <strong>{weather?.current?.temperature_2m ?? '---'} °C</strong>
            </div>
            <div>
              <p className="label">Humedad</p>
              <strong>{weather?.current?.relative_humidity_2m ?? '--'}%</strong>
            </div>
            <div>
              <p className="label">Zona horaria</p>
              <strong>{weather?.timezone ?? 'Sin definir'}</strong>
            </div>
          </div>
          <p className="warning">
            Esta sección rehace cálculos caros cada render. Sin memoización, el
            CPU se dispara.
          </p>
        </div>

        <div className="panel">
          <h2>Pronóstico diario</h2>
          <div className="forecast">
            {weather?.daily?.time?.map((day, index) => (
              <article key={day} className="day-card">
                <p className="label">{day}</p>
                <strong>
                  {weather.daily?.temperature_2m_min?.[index]}° /{' '}
                  {weather.daily?.temperature_2m_max?.[index]}°
                </strong>
                <p className="noise">
                  {OVERSIZED_TEXT_GALLERY[index % OVERSIZED_TEXT_GALLERY.length]}
                </p>
              </article>
            )) ?? <p>Sin datos cargados</p>}
          </div>
          <p className="warning">
            El mapa recorre listas enormes en caliente. Un split en componentes
            + lazy loading lo aliviaría.
          </p>
        </div>

        <div className="panel tall">
          <h2>Lista gigante de ciudades virtuales</h2>
          <p>
            Renderizamos cientos de nodos aunque no se muestran en pantalla.
            Tree shaking no aplica porque todo está en este archivo.
          </p>
          <div className="virtual-list">
            {massiveCityList.map((city) => (
              <div key={`${city.name}-${city.index}`} className="virtual-row">
                <span>{city.name}</span>
                <span>{city.weight.toFixed(2)}</span>
                {/* <span>{Math.random() * pulse}</span> */}
                <span className="noise">
                  {fakeServiceWorkerCache[city.index % fakeServiceWorkerCache.length]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel tall">
          <h2>Historial sintético</h2>
          <p>
            Generamos matrices grandes en cada render. El recálculo es costoso y
            se podría encapsular con <code>useMemo</code>.
          </p>
          <div className="history">
            {heavyHistory.map((row, index) => (
              <p key={index} className="noise">
                {row}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="footer">
        <div>
          <p className="label">Estado</p>
          <strong>{status}</strong>
        </div>
        <div className="logs">
          <p className="label">Logs de peticiones (sin throttle)</p>
          <ul>
            {logs.map((log, index) => (
              <li key={`${log}-${index}`}>{log}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default App
