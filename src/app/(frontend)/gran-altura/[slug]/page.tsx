import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { Footer } from '@/components/Footer'
import { WhatsappFloat } from '@/components/WhatsappFloat'
import { Lightbox } from '@/components/Lightbox'
import { FichaCard } from '@/components/FichaCard'
import {
  EDIFICIOS_ALTURA,
  ESTADO_LABEL,
  edificioPorSlug,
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

  return (
    <>
      <SiteHeader />

      <div className="detail-hero">
        <Link href="/#gran-altura" className="detail-back">
          ← Ver todos los edificios
        </Link>
        <h1 className="detail-title">{e.nombre}</h1>
        <p className="detail-loc">
          {e.direccion}, {e.localidad}
        </p>
        <div className="detail-tags">
          <span className="detail-tag">{e.paradas} paradas</span>
          {e.estado && <span className="detail-tag">{ESTADO_LABEL[e.estado]}</span>}
        </div>
      </div>

      <section className="equipo-block">
        <div className="equipo-head">
          <div className="ficha-num">EL EDIFICIO</div>
        </div>
        <Lightbox photos={fotosEdificioDe(e)} titulo={`${e.nombre} — edificio`} vertical />
      </section>

      {ascensores.length > 0 && (
        <section className="equipo-block">
          <div className="equipo-head">
            <div className="ficha-num">ASCENSORES INSTALADOS</div>
          </div>
          <Lightbox photos={ascensores} titulo={`${e.nombre} — ascensores`} />
        </section>
      )}

      <div className="detail-ficha detail-ficha-single">
        <FichaCard eq={e.equipo} />
      </div>

      <div className="detail-end" />
      <Footer />
      <WhatsappFloat />
    </>
  )
}
