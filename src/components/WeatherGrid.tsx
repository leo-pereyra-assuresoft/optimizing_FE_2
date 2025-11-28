import type { WeatherResult } from "../types/weather-result";
import Forecast from "./Forecast";
import { History } from "./History";
import MassiveCityList from "./MassiveCityList";
import { WeatherParams } from "./WeatherParams";
//import React from "react";

interface WeatherGridProps {
  weather: WeatherResult | null;
  query: string;
  heavyHistory: string[];
}

//const Forecast = React.lazy(() => import('./Forecast'));  
/*const MassiveCityList = React.lazy(() => import('./MassiveCityList'));  
const History = React.lazy(() => import('./History')); */

export const WeatherGrid = ({weather, query, heavyHistory}: WeatherGridProps) => {
  return (
    <section className="weather-grid">
        <div className="panel">
          <h2>Condición actual</h2>
          <div className="current">
            <WeatherParams label="Temperatura" value={weather?.current?.temperature_2m} complement={"---"} unit=" °C"/>
            <WeatherParams label="Humedad" value={weather?.current?.relative_humidity_2m} complement={"--"} unit="%"/>
            <WeatherParams label="Zona horaria" value={weather?.timezone} complement={"Sin definir"}/>
          </div>
          <p className="warning">
            Esta sección rehace cálculos caros cada render. Sin memoización, el
            CPU se dispara.
          </p>
        </div>

        <div className="panel">
          <h2>Pronóstico diario</h2>
          <Forecast weather={weather}/>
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
          <MassiveCityList query={query}/>
        </div>

        <div className="panel tall">
          <h2>Historial sintético</h2>
          <p>
            Generamos matrices grandes en cada render. El recálculo es costoso y
            se podría encapsular con <code>useMemo</code>.
          </p>
          <History heavyHistory={heavyHistory}/>
        </div>
      </section>
  )
}
