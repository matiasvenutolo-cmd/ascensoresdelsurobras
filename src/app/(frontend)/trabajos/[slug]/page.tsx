import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { Footer } from '@/components/Footer'
import { WhatsappFloat } from '@/components/WhatsappFloat'
import { Lightbox } from '@/components/Lightbox'
import { ObraCard } from '@/components/ObraCard'
import { CountUp } from '@/components/CountUp'
import { Reveal } from '@/components/Reveal'
import { OpenDrawerButton } from '@/components/ContactDrawer'
import { WhatsappIcon } from '@/components/icons'
import { SITE } from '@/data/site'
import { TRABAJOS, trabajoPorSlug, fotosDe, fotoDe, cantidadEquipos, type Equipo } from '@/data/trabajos'
import { categoriaPorSlug } from '@/data/categorias'

export function generateStaticParams() {
  return TRABAJOS.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const t = trabajoPorSlug(slug)
  if (!t) return { title: 'Obra no encontrada — ADS Ascensores del Sur' }
  return {
    title: `${t.titulo} — ADS Ascensores del Sur`,
    description: `${t.direccion}, ${t.localidad} — ${t.equipos.map((e) => e.resumen).join(', ')}`,
  }
}

function specsDe(eq: Equipo) {
  return [
    eq.paradas ? { valor: eq.paradas, unidad: 'paradas' } : null,
    eq.cargaUtilKg ? { valor: eq.cargaUtilKg, unidad: 'kg de carga útil' } : null,
    eq.velocidadMpm ? { valor: eq.velocidadMpm, unidad: 'metros por minuto' } : null,
  ].filter(Boolean) as { valor: number | string; unidad: string }[]
}

export default async function TrabajoDetalle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = trabajoPorSlug(slug)
  if (!t) notFound()

  const porEquipo = t.equipos.some((eq) => eq.fotos?.length)
  const capitulos = t.equipos.map((eq, i) => ({
    eq,
    cat: categoriaPorSlug(eq.categoria ?? t.categorias[0])?.nombre,
    fotos: porEquipo ? (eq.fotos ?? []).map((n) => fotoDe(t, n)) : i === 0 ? fotosDe(t) : [],
  }))
  const portada = capitulos[0]?.fotos[0] ?? fotoDe(t, 1)
  const totalEquipos = t.equipos.reduce((n, eq) => n + cantidadEquipos(eq), 0)
  const cats = t.categorias.map((c) => categoriaPorSlug(c)?.nombre).filter(Boolean) as string[]
  const relacionadas = TRABAJOS.filter((o) => o !== t && o.categorias.some((c) => t.categorias.includes(c))).slice(0, 4)

  return (
    <>
      <SiteHeader />

      <section className="ga-hero ob-hero">
        <Image src={portada} alt={t.titulo} fill priority sizes="100vw" className="ga-hero-img" />
        <div className="ga-hero-shade" />
        <div className="ga-hero-in">
          <Link href="/#obras" className="ga-back">
            ← Obras terminadas
          </Link>
          <div className="ga-kicker">Obra terminada · {t.localidad}</div>
          <h1>{t.titulo}</h1>
          <p className="ga-addr">
            {t.direccion}, {t.localidad}
          </p>
          <div className="ob-chips">
            {cats.map((c) => (
              <span key={c}>{c}</span>
            ))}
            {t.tipoEdificio && <span>{t.tipoEdificio}</span>}
          </div>
          <div className="ga-specs">
            <div>
              <b>
                <CountUp value={totalEquipos} />
              </b>
              <span>{totalEquipos === 1 ? 'equipo instalado' : 'equipos instalados'}</span>
            </div>
            <div>
              <b>
                <CountUp value={t.fotos} />
              </b>
              <span>fotos de la obra</span>
            </div>
          </div>
        </div>
      </section>

      {capitulos.map(({ eq, cat, fotos }, i) => (
        <section className={`ob-cap${i % 2 ? ' ob-cap-alt' : ''}`} key={i}>
          <div className="ob-cap-in">
            <div className="ob-info" data-reveal>
              <div className="ob-eyebrow">
                {t.equipos.length > 1 ? `Equipo ${i + 1} de ${t.equipos.length}` : 'El equipo'}
                {cat && <span>{cat}</span>}
              </div>
              <h2>{eq.resumen}</h2>
              <div className="ob-specs">
                {specsDe(eq).map((s) => (
                  <div key={s.unidad}>
                    <b>
                      <CountUp value={s.valor} />
                    </b>
                    <span>{s.unidad}</span>
                  </div>
                ))}
              </div>
              {eq.detalle && <p>{eq.detalle}</p>}
            </div>
            {fotos.length > 0 && (
              <div className="ob-photos reveal-photos" data-reveal>
                <Lightbox photos={fotos} titulo={cat ? `${t.titulo} — ${cat}` : t.titulo} variant="editorial" max={7} />
              </div>
            )}
          </div>
        </section>
      ))}

      <section className="ga-sec">
        <div className="ga-ficha ob-cta-wrap" data-reveal>
          <div>
            <div className="label">Tu proyecto</div>
            <h2>
              ¿Tenés una obra con un <span className="orange">requerimiento similar?</span>
            </h2>
            <p>Te asesoramos desde el primer contacto: relevamiento, proyecto, fabricación, instalación y puesta en marcha.</p>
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
            <h2>
              Otras obras de <span className="orange">{(cats[0] ?? 'ADS').toLowerCase()}.</span>
            </h2>
          </div>
          <div className="ga-grid reveal-cards" data-reveal>
            {relacionadas.map((o) => (
              <ObraCard t={o} categoria={o.categorias.find((c) => t.categorias.includes(c))} key={o.slug} />
            ))}
          </div>
        </section>
      )}

      <Footer />
      <WhatsappFloat />
      <Reveal />
    </>
  )
}
