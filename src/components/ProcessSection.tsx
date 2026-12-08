import { IngenieriaAnimation } from './IngenieriaAnimation'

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

/** "Cómo trabajamos": las 5 etapas en una tarjeta azul, junto al corte del ascensor. */
export function ProcesoCard() {
  return (
    <div className="proceso-card" id="proceso">
      <div className="process-layout">
        <div className="process-main">
          <div className="process-side">
            <div className="label">Cómo trabajamos</div>
            <h3>
              Soluciones <span className="orange">llave en mano</span> desde el inicio del proyecto.
            </h3>
            <p>
              Ofrecemos asesoramiento desde el primer contacto y entregamos soluciones que cumplen normativas, con el
              respaldo de nuestra calidad reconocida y en los tiempos de entrega acordados.
            </p>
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
        <div className="diagram">
          <IngenieriaAnimation />
        </div>
      </div>
    </div>
  )
}
