import type { ReactNode } from 'react'
import { OpenDrawerButton } from '@/components/ContactDrawer'
import { WhatsappIcon } from '@/components/icons'
import { CatalogoCard } from '@/components/CatalogoCard'
import { SITE } from '@/data/site'
import type { ItemCatalogo } from '@/data/catalogo'

/** Cierre común de las fichas: llamado a conversar y obras relacionadas. */
export function FichaCierre({
  pregunta,
  bajada,
  relacionadasTitulo,
  relacionadas,
}: {
  pregunta: ReactNode
  bajada: string
  relacionadasTitulo: ReactNode
  relacionadas: { item: ItemCatalogo; img?: string }[]
}) {
  return (
    <>
      <section className="ga-sec">
        <div className="ga-ficha ob-cta-wrap" data-reveal>
          <div>
            <div className="label">Tu proyecto</div>
            <h2>{pregunta}</h2>
            <p>{bajada}</p>
          </div>
          <div className="ga-cta">
            <h3>Conversemos de tu obra</h3>
            <p>Contanos destino, ubicación y equipo requerido.</p>
            <div className="ga-cta-actions">
              <OpenDrawerButton className="btn btn-primary">Conversemos</OpenDrawerButton>
              <a className="btn btn-ghost" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon size={17} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {relacionadas.length > 0 && (
        <section className="ga-sec ga-sec-paper">
          <div className="ga-sec-head" data-reveal>
            <div className="label">Más obras</div>
            <h2>{relacionadasTitulo}</h2>
          </div>
          <div className="ga-grid reveal-cards" data-reveal>
            {relacionadas.map(({ item, img }) => (
              <CatalogoCard item={item} img={img} key={item.id} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
