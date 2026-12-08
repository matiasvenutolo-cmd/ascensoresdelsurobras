import { WrenchIcon, PowerIcon, ShieldCheckIcon, HeadsetIcon } from './icons'
import { Planos } from './Planos'
import { ProcesoCard, IngenieriaBand } from './ProcessSection'

const PILARES = [
  { titulo: 'Calidad', texto: 'Procesos, proveedores y experiencia puestos al servicio de una solución confiable.' },
  { titulo: 'Seguridad', texto: 'Diseño y ejecución con foco en la seguridad de las personas y del equipo técnico.' },
  { titulo: 'Normativa', texto: 'Una condición de proyecto, no una revisión de último momento.' },
  {
    titulo: 'Experiencia',
    texto: 'Más de tres décadas trabajando en transporte vertical y desarrollando soluciones a medida.',
  },
]

const POSTVENTA = [
  { titulo: 'Instalación', texto: 'Montaje del equipo en obra.', Icono: WrenchIcon },
  { titulo: 'Puesta en marcha', texto: 'Pruebas y entrega del equipo funcionando.', Icono: PowerIcon },
  { titulo: 'Garantía de 1 año', texto: 'Respaldo durante el primer año.', Icono: ShieldCheckIcon, destacado: true },
  { titulo: 'Servicio postventa', texto: 'Seguimos presentes después de la entrega.', Icono: HeadsetIcon, destacado: true },
]

/** La empresa y cómo trabajamos, en una sola sección: presentación + plano, etapas, postventa y pilares, ingeniería. */
export function StatementSection() {
  return (
    <section className="section statement" id="empresa">
      <div className="emp-head">
        <div>
          <div className="label">La empresa</div>
          <h2 className="section-title">
            El equipo entra <span className="orange">antes</span> que el ascensor.
          </h2>
          <p className="statement-lead">Más de 30 años transformando requerimientos técnicos en soluciones a medida.</p>
          <p className="statement-sub">
            La confianza en una obra se gana con experiencia real, procesos claros y cumplimiento normativo en cada
            instalación.
          </p>
        </div>
        <Planos className="emp-plano" theme="paper" crop="sheet" />
      </div>

      <ProcesoCard />

      <div className="after-sale" aria-label="Más allá de la instalación">
        <div className="after-sale-head">
          <div className="after-sale-label">Más allá de la instalación</div>
          <p>Acompañamos cada equipo también después de la entrega.</p>
        </div>
        <ol className="after-sale-steps">
          {POSTVENTA.map(({ Icono, ...p }) => (
            <li className={p.destacado ? 'hl' : undefined} key={p.titulo}>
              <span className="after-sale-n">
                <Icono size={20} />
              </span>
              <strong>{p.titulo}</strong>
              <small>{p.texto}</small>
            </li>
          ))}
        </ol>
        <div className="after-sale-pilares">
          {PILARES.map((p) => (
            <div className="after-sale-pilar" key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </div>
          ))}
        </div>
      </div>

      <IngenieriaBand />
    </section>
  )
}
