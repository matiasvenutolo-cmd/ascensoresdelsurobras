import { EDIFICIOS_ALTURA } from '@/data/edificiosAltura'
import { itemDeEdificio } from '@/data/catalogo'
import { CatalogoCard } from './CatalogoCard'

const GRUPOS = [
  { estado: 'terminado', titulo: 'Terminados' },
  { estado: 'en-obra', titulo: 'En obra' },
] as const

const paradas = EDIFICIOS_ALTURA.flatMap((e) => String(e.paradas).match(/\d+/g)?.map(Number) ?? [])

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
          <p className="ga-claim">Nos estamos consolidando como el único proveedor para edificios de gran altura.</p>
          <p className="ga-dato">
            <b>{EDIFICIOS_ALTURA.length} torres</b> de {Math.min(...paradas)} a {Math.max(...paradas)} paradas.
          </p>
          Entrá a cada una para ver el edificio y sus ascensores.
        </div>
      </div>
      {GRUPOS.map((g) => {
        const torres = EDIFICIOS_ALTURA.filter((e) => e.estado === g.estado)
        if (torres.length === 0) return null
        return (
          <div className="ga-grupo" key={g.estado}>
            <div className="ga-grupo-head">
              <h3>{g.titulo}</h3>
              <span>
                {torres.length} {torres.length === 1 ? 'torre' : 'torres'}
              </span>
            </div>
            <div className="ga-grid">
              {torres.map((e) => (
                <CatalogoCard item={itemDeEdificio(e)} key={e.slug} />
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}
