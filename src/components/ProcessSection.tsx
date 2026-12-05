import { SITE } from '@/data/site'
import Link from 'next/link'
import { IngenieriaAnimation } from './IngenieriaAnimation'
import { EDIFICIOS_ALTURA } from '@/data/edificiosAltura'

const STEPS = [
  {
    n: '01',
    titulo: 'Asesoramos',
    texto: 'Analizamos necesidades, recorrido, cargas y condiciones de obra para definir el camino correcto.',
  },
  {
    n: '02',
    titulo: 'Diseñamos',
    texto: 'Traducimos el requerimiento en una solución funcional que pueda integrarse con el proyecto.',
  },
  {
    n: '03',
    titulo: 'Proyectamos',
    texto: 'Definimos tipología, dimensiones, tecnología y condiciones necesarias para ejecutar la solución.',
  },
  {
    n: '04',
    titulo: 'Entregamos',
    texto: 'Coordinamos la entrega del equipo con el respaldo industrial y la experiencia acumulada de la empresa.',
  },
  {
    n: '05',
    titulo: 'Instalamos',
    texto: 'Acompañamos la ejecución hasta la puesta en servicio del equipo.',
  },
]

export function ProcessSection() {
  return (
    <section className="section process" id="proceso">
      <div className="process-layout">
        <div className="process-side">
          <div className="label">Cómo trabajamos</div>
          <h3>
            Soluciones <span className="orange">llave en mano</span> desde el inicio del proyecto.
          </h3>
          <p>
            Ofrecemos asesoramiento desde el primer contacto y entregamos soluciones que cumplen normativas, con el
            respaldo de nuestra calidad reconocida y en los tiempos de entrega acordados.
          </p>
          <div className="process-line" />
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <article className="step" key={s.n}>
              <div className="step-no">{s.n}</div>
              <h4>{s.titulo}</h4>
              <p>{s.texto}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="process-engineering">
        <div className="diagram">
          <IngenieriaAnimation />
        </div>
        <div className="engineering-copy">
          <div className="process-eng-title">Ingeniería y gestión de proyecto</div>
          <p>
            El equipo de ingeniería tiene a cargo la gestión integral del proyecto, para asegurar el cumplimiento
            técnico y normativo de principio a fin — desde el anteproyecto hasta la puesta en servicio.
          </p>
          <div className="highrise">
            <div className="highrise-kicker">Gran altura</div>
            <p>Nos estamos consolidando como el único proveedor para edificios de gran altura.</p>
            {EDIFICIOS_ALTURA.length > 0 && (
              <Link href="#gran-altura" className="highrise-link">
                Ver edificios de gran altura →
              </Link>
            )}
          </div>
          <div className="engineering-facts">
            <div className="fact">
              <strong>{SITE.aniosTrayectoria}+</strong>
              <span>Años de trayectoria</span>
            </div>
            <div className="fact">
              <strong>{SITE.planta}</strong>
              <span>Planta industrial propia</span>
            </div>
            <div className="fact">
              <strong>360°</strong>
              <span>Del proyecto a la puesta en servicio</span>
            </div>
            <div className="fact fact-wide">
              <strong>
                {SITE.coberturaAmba} · {SITE.coberturaRegion}
              </strong>
              <span>Zona de cobertura · {SITE.coberturaCosta.join(' · ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
