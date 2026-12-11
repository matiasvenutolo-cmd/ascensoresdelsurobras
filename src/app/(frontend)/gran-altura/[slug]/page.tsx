import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { Footer } from '@/components/Footer'
import { WhatsappFloat } from '@/components/WhatsappFloat'
import { Lightbox } from '@/components/Lightbox'
import { FloorIndicator } from '@/components/FloorIndicator'
import { Reveal } from '@/components/Reveal'
import { FichaHero } from '@/components/ficha/FichaHero'
import { EquipoCapitulo } from '@/components/ficha/EquipoCapitulo'
import { FichaCierre } from '@/components/ficha/FichaCierre'
import {
  EDIFICIOS_ALTURA,
  ESTADO_LABEL,
  cantidadAscensores,
  edificioPorSlug,
  fachadaDe,
  fotosAscensoresDe,
  fotosEdificioDe,
} from '@/data/edificiosAltura'
import { categoriaPorSlug } from '@/data/categorias'
import { datosFicha } from '@/data/ficha'
import { itemDeEdificio } from '@/data/catalogo'

export const dynamicParams = false

export function generateStaticParams() {
  return EDIFICIOS_ALTURA.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const e = edificioPorSlug(slug)
  if (!e) return { title: 'Edificio no encontrado — ADS Ascensores del Sur' }
  return {
    title: `${e.nombre} — Edificios de altura — ADS Ascensores del Sur`,
    description: `${e.direccion}, ${e.localidad} — ${e.equipo.resumen}, ${e.paradas} paradas`,
  }
}

export default async function EdificioAlturaDetalle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const e = edificioPorSlug(slug)
  if (!e) notFound()

  const i = EDIFICIOS_ALTURA.indexOf(e)
  const otros = [1, 2, 3, 4].map((k) => EDIFICIOS_ALTURA[(i + k) % EDIFICIOS_ALTURA.length]).filter((o) => o !== e)
  const item = itemDeEdificio(e)
  const tipo = categoriaPorSlug(item.categorias[0])?.nombre

  const datos = datosFicha({
    equipos: cantidadAscensores(e),
    equipoSingular: 'ascensor',
    equipoPlural: 'ascensores',
    paradas: e.paradas,
    cargaUtilKg: e.equipo.cargaUtilKg,
    velocidadMpm: e.equipo.velocidadMpm,
  })

  return (
    <>
      <SiteHeader />

      <FichaHero
        img={fachadaDe(e)}
        alt={`Fachada de ${e.nombre}`}
        volver={{ href: '/#gran-altura', label: 'Edificios de altura' }}
        kicker={
          <>
            Edificio de altura · {e.localidad}
            {e.estado && <span className="ga-hero-estado">{ESTADO_LABEL[e.estado]}</span>}
          </>
        }
        titulo={e.nombre}
        direccion={`${e.direccion}, ${e.localidad}`}
        chips={tipo ? [tipo] : []}
        datos={datos}
        extra={<FloorIndicator paradas={e.paradas} />}
      />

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

      <EquipoCapitulo
        eyebrow="Los ascensores"
        titulo={e.equipo.resumen}
        datos={[]}
        detalle={e.equipo.detalle}
        fotos={fotosAscensoresDe(e)}
        tituloGaleria={`${e.nombre} — ascensores`}
        alt
      />

      <FichaCierre
        pregunta={
          <>
            ¿Tenés un proyecto de <span className="orange">edificio en altura?</span>
          </>
        }
        bajada="Te asesoramos desde el anteproyecto hasta la puesta en servicio."
        relacionadasTitulo={
          <>
            Otros edificios <span className="orange">de altura.</span>
          </>
        }
        relacionadas={otros.map((o) => ({ item: itemDeEdificio(o) }))}
      />

      <Footer />
      <WhatsappFloat />
      <Reveal />
    </>
  )
}
