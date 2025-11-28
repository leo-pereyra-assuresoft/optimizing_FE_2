import React from "react";

interface FooterProps {
  status: 'idle' | 'loading' | 'error' | 'ready';
  logs: string[];
}
export const Footer = React.memo( ({status, logs}: FooterProps) => {
  return (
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
  )
},
(prev, next) => prev.status === next.status && prev.logs.length === next.logs.length
)
