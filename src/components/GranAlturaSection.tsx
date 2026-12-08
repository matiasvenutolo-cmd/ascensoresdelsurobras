import { EDIFICIOS_ALTURA } from '@/data/edificiosAltura'
import { itemDeEdificio } from '@/data/catalogo'
import { GranAlturaGrilla } from './GranAlturaGrilla'

const paradas = EDIFICIOS_ALTURA.flatMap((e) => String(e.paradas).match(/\d+/g)?.map(Number) ?? [])

export function GranAlturaSection() {
  if (EDIFICIOS_ALTURA.length === 0) return null

  return (
    <section className="section gran-altura" id="gran-altura">
      <div className="section-head">
        <div>
          <div className="label">Nuestro diferencial</div>
          <h2 className="section-title">
            Proveedores especializados para <span className="orange">edificios de gran altura.</span>
          </h2>
        </div>
        <div className="section-copy">
          <p className="ga-dato">
            <b>{EDIFICIOS_ALTURA.length} torres</b> de {Math.min(...paradas)} a {Math.max(...paradas)} paradas.
          </p>
          Mirá nuestros trabajos.
        </div>
      </div>
      <GranAlturaGrilla torres={EDIFICIOS_ALTURA.map((e) => ({ estado: e.estado, item: itemDeEdificio(e) }))} />
    </section>
  )
}
