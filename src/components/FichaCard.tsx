import type { Equipo } from '@/data/trabajos'

export function FichaCard({ eq, num }: { eq: Equipo; num?: number }) {
  return (
    <div className="ficha-card">
      {num !== undefined && <div className="ficha-num">{String(num).padStart(2, '0')} / EQUIPO</div>}
      <h4>{eq.resumen}</h4>
      <div className="ficha-stats">
        {eq.cargaUtilKg && (
          <div className="ficha-stat">
            <b>{eq.cargaUtilKg}</b>
            <span>kg</span>
          </div>
        )}
        {eq.paradas && (
          <div className="ficha-stat">
            <b>{eq.paradas}</b>
            <span>paradas</span>
          </div>
        )}
        {eq.velocidadMpm && (
          <div className="ficha-stat">
            <b>{eq.velocidadMpm}</b>
            <span>mpm</span>
          </div>
        )}
      </div>
      {eq.detalle && <p>{eq.detalle}</p>}
    </div>
  )
}
