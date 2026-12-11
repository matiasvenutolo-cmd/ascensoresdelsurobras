import { EDIFICIOS_ALTURA } from '@/data/edificiosAltura'
import { itemDeEdificio } from '@/data/catalogo'
import { GranAlturaGrilla } from './GranAlturaGrilla'

export function GranAlturaSection() {
  if (EDIFICIOS_ALTURA.length === 0) return null

  return (
    <section className="section gran-altura" id="gran-altura">
      <div className="section-head section-head-solo">
        <div>
          <div className="label">Nuestro diferencial</div>
          <h2 className="section-title">
            Proveedores especializados para <span className="orange">edificios de altura.</span>
          </h2>
          <p className="ga-dato">Algunos ejemplos.</p>
        </div>
      </div>
      <GranAlturaGrilla torres={EDIFICIOS_ALTURA.map((e) => ({ estado: e.estado, item: itemDeEdificio(e) }))} />
    </section>
  )
}
