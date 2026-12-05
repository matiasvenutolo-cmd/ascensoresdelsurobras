import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { Footer } from '@/components/Footer'
import { WhatsappFloat } from '@/components/WhatsappFloat'
import { Lightbox } from '@/components/Lightbox'
import { GaCard } from '@/components/GaCard'
import { CountUp } from '@/components/CountUp'
import { FloorIndicator } from '@/components/FloorIndicator'
import { Reveal } from '@/components/Reveal'
import { OpenDrawerButton } from '@/components/ContactDrawer'
import { WhatsappIcon } from '@/components/icons'
import { SITE } from '@/data/site'
import {
  EDIFICIOS_ALTURA,
  ESTADO_LABEL,
  cantidadAscensores,
  edificioPorSlug,
  fachadaDe,
  fotosAscensoresDe,
  fotosEdificioDe,
} from '@/data/edificiosAltura'

export const dynamicParams = false

export function generateStaticParams() {
  return EDIFICIOS_ALTURA.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const e = edificioPorSlug(slug)
  if (!e) return { title: 'Edificio no encontrado — ADS Ascensores del Sur' }
  return {
    title: `${e.nombre} — Gran altura — ADS Ascensores del Sur`,
    description: `${e.direccion}, ${e.localidad} — ${e.equipo.resumen}, ${e.paradas} paradas`,
  }
}

export default async function EdificioAlturaDetalle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const e = edificioPorSlug(slug)
  if (!e) notFound()

  const ascensores = fotosAscensoresDe(e)
  const cantidad = cantidadAscensores(e)
  const i = EDIFICIOS_ALTURA.indexOf(e)
  const otros = [1, 2, 3, 4].map((k) => EDIFICIOS_ALTURA[(i + k) % EDIFICIOS_ALTURA.length]).filter((o) => o !== e)

  const specs = [
    cantidad ? { valor: cantidad, unidad: cantidad === 1 ? 'ascensor' : 'ascensores' } : null,
    e.equipo.velocidadMpm ? { valor: e.equipo.velocidadMpm, unidad: 'metros por minuto' } : null,
    e.equipo.cargaUtilKg ? { valor: e.equipo.cargaUtilKg, unidad: 'kg de carga útil' } : null,
  ].filter(Boolean) as { valor: number | string; unidad: string }[]

  return (
    <>
      <SiteHeader />

      <section className="ga-hero">
        <Image src={fachadaDe(e)} alt={`Fachada de ${e.nombre}`} fill priority sizes="100vw" className="ga-hero-img" />
        <div className="ga-hero-shade" />
        <FloorIndicator paradas={e.paradas} />
        <div className="ga-hero-in">
          <Link href="/#gran-altura" className="ga-back">
            ← Edificios de gran altura
          </Link>
          <div className="ga-kicker">
            Gran altura · {e.localidad}
            {e.estado && <span className="ga-hero-estado">{ESTADO_LABEL[e.estado]}</span>}
          </div>
          <h1>{e.nombre}</h1>
          <p className="ga-addr">
            {e.direccion}, {e.localidad}
          </p>
          <div className="ga-specs">
            {specs.map((s) => (
              <div key={s.unidad}>
                <b>
                  <CountUp value={s.valor} />
                </b>
                <span>{s.unidad}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ga-sec">
        <div className="ga-sec-head" data-reveal>
          <div className="label">El edificio</div>
          <h2>
            {e.paradas} paradas, <span className="orange">vistas desde la calle.</span>
          </h2>
        </div>
        <div className="reveal-photos" data-reveal>
          <Lightbox photos={fotosEdificioDe(e)} titulo={`${e.nombre} — edificio`} variant="mosaic" />
        </div>
      </section>

      {ascensores.length > 0 && (
        <section className="ga-sec ga-sec-dark">
          <div className="ga-sec-head" data-reveal>
            <div className="label">Los ascensores</div>
            <h2>
              {cantidad ? `${cantidad} ascensores ` : 'Ascensores '}
              <span className="orange">instalados por ADS.</span>
            </h2>
          </div>
          <div className="reveal-photos" data-reveal>
            <Lightbox photos={ascensores} titulo={`${e.nombre} — ascensores`} variant="strip" />
          </div>
        </section>
      )}

      <section className="ga-sec">
        <div className="ga-ficha" data-reveal>
          <div>
            <div className="label">Ficha técnica</div>
            <h2>{e.equipo.resumen}</h2>
            {e.equipo.detalle && <p>{e.equipo.detalle}</p>}
          </div>
          <div className="ga-cta">
            <h3>¿Tenés un proyecto de gran altura?</h3>
            <p>Te asesoramos desde el anteproyecto hasta la puesta en servicio.</p>
            <div className="ga-cta-actions">
              <OpenDrawerButton className="btn btn-primary">Conversemos</OpenDrawerButton>
              <a
                className="btn btn-ghost"
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappIcon size={17} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ga-sec ga-sec-paper">
        <div className="ga-sec-head" data-reveal>
          <div className="label">Más edificios</div>
          <h2>
            Otros proyectos de <span className="orange">gran altura.</span>
          </h2>
        </div>
        <div className="ga-grid ga-grid-otros reveal-cards" data-reveal>
          {otros.map((o) => (
            <GaCard e={o} key={o.slug} />
          ))}
        </div>
      </section>

      <Footer />
      <WhatsappFloat />
      <Reveal />
    </>
  )
}
