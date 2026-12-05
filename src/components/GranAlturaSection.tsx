import { EDIFICIOS_ALTURA } from '@/data/edificiosAltura'
import { GaCard } from './GaCard'

export function GranAlturaSection() {
  if (EDIFICIOS_ALTURA.length === 0) return null

  return (
    <section className="section gran-altura" id="gran-altura">
      <div className="section-head">
        <div>
          <div className="label">Gran altura</div>
          <h2 className="section-title">
            Edificios de <span className="orange">gran altura.</span>
          </h2>
        </div>
        <div className="section-copy">
          Nos estamos consolidando como el único proveedor para edificios de gran altura. Entrá a cada uno para ver el
          edificio y los ascensores instalados.
        </div>
      </div>
      <div className="ga-grid">
        {EDIFICIOS_ALTURA.map((e) => (
          <GaCard e={e} key={e.slug} />
        ))}
      </div>
    </section>
  )
}
