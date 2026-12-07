import { CountUp } from '@/components/CountUp'
import { Lightbox } from '@/components/Lightbox'
import type { Dato } from '@/data/ficha'

/** Un bloque por equipo: ficha (qué es, datos propios, terminaciones) y su propia galería. */
export function EquipoCapitulo({
  eyebrow,
  categoria,
  titulo,
  datos,
  detalle,
  fotos,
  tituloGaleria,
  alt = false,
}: {
  eyebrow: string
  categoria?: string
  titulo: string
  /** Vacío cuando la obra tiene un solo equipo: sus datos ya están en la portada. */
  datos: Dato[]
  detalle?: string
  fotos: string[]
  tituloGaleria: string
  alt?: boolean
}) {
  const solo = fotos.length === 0
  return (
    <section className={`ob-cap${alt ? ' ob-cap-alt' : ''}${solo ? ' ob-cap-solo' : ''}`}>
      <div className="ob-cap-in">
        <div className="ob-info" data-reveal>
          <div className="ob-eyebrow">
            {eyebrow}
            {categoria && <span>{categoria}</span>}
          </div>
          <h2>{titulo}</h2>
          {datos.length > 0 && (
            <div className="ob-specs">
              {datos.map((d) => (
                <div key={d.unidad}>
                  <b>
                    <CountUp value={d.valor} />
                  </b>
                  <span>{d.unidad}</span>
                </div>
              ))}
            </div>
          )}
          {detalle && (
            <div className="ob-detalle">
              <div className="ob-detalle-k">Terminaciones</div>
              <p>{detalle}</p>
            </div>
          )}
        </div>
        {!solo && (
          <div className="ob-photos reveal-photos" data-reveal>
            <Lightbox photos={fotos} titulo={tituloGaleria} variant="editorial" max={7} />
          </div>
        )}
      </div>
    </section>
  )
}
