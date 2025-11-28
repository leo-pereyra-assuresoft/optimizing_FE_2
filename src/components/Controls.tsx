import { useEffect } from "react";
import { CITY_COORDS } from "../constants/city-coords";

interface ControlsProps {
  query: string;
  setQuery: (value: string) => void;
  fetchWeather: (city: string) => Promise<void>
}

export const Controls = ({
  query,
  setQuery,
  fetchWeather,
}: ControlsProps) => {

  useEffect(() => {
    const id = setTimeout(() => {
      if (query.trim()) fetchWeather(query);
    }, 800);

    return () => clearTimeout(id);
  }, [query, fetchWeather]);

  return (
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
            className={city === query ? "selected" : ""}
            onClick={() => setQuery(city)}
          >
            {city}
          </button>
        ))}
      </div>
    </section>
  );
};
