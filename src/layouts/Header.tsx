import { MetricComponent } from "../components/MetricComponent";

interface HeaderProps {
  fakeServiceWorkerCache: string[];
  heavyHistory: string[];
  logs: string[];
}
export const Header = ({logs, fakeServiceWorkerCache, heavyHistory}: HeaderProps) => {
  return (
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
            <MetricComponent label={"Consultas"} value={logs.length}/>
            <MetricComponent label={"Peso sintético"} value={fakeServiceWorkerCache.length * 3}/>
            <MetricComponent label={"Historial generado"} value={heavyHistory.length}/>
          </div>
        </div>
      </header>
  )
}
