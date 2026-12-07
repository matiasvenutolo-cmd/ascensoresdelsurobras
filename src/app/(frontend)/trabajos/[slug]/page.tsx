import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { Footer } from '@/components/Footer'
import { WhatsappFloat } from '@/components/WhatsappFloat'
import { Reveal } from '@/components/Reveal'
import { FichaHero } from '@/components/ficha/FichaHero'
import { EquipoCapitulo } from '@/components/ficha/EquipoCapitulo'
import { FichaCierre } from '@/components/ficha/FichaCierre'
import { TRABAJOS, trabajoPorSlug, fotosDe, fotoDe, cantidadEquipos } from '@/data/trabajos'
import { categoriaPorSlug } from '@/data/categorias'
import { datosFicha, destinoLabel, juntar } from '@/data/ficha'
import { itemDeObra } from '@/data/catalogo'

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

export default async function TrabajoDetalle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = trabajoPorSlug(slug)
  if (!t) notFound()

  const varios = t.equipos.length > 1
  const porEquipo = t.equipos.some((eq) => eq.fotos?.length)
  const capitulos = t.equipos.map((eq, i) => ({
    eq,
    cat: categoriaPorSlug(eq.categoria ?? t.categorias[0])?.nombre,
    fotos: porEquipo ? (eq.fotos ?? []).map((n) => fotoDe(t, n)) : i === 0 ? fotosDe(t) : [],
  }))
  const portada = capitulos.find((c) => c.fotos.length)?.fotos[0] ?? fotoDe(t, 1)
  const cats = t.categorias.map((c) => categoriaPorSlug(c)?.nombre).filter(Boolean) as string[]
  const destino = destinoLabel(t.tipoEdificio)

  const datos = datosFicha({
    equipos: t.equipos.reduce((n, eq) => n + cantidadEquipos(eq), 0),
    paradas: juntar(t.equipos.map((eq) => eq.paradas)),
    cargaUtilKg: juntar(t.equipos.map((eq) => eq.cargaUtilKg)),
    velocidadMpm: juntar(t.equipos.map((eq) => eq.velocidadMpm)),
  })

  const relacionadas = TRABAJOS.filter((o) => o !== t && o.categorias.some((c) => t.categorias.includes(c)))
    .slice(0, 4)
    .map((o) => {
      const c = o.categorias.find((x) => t.categorias.includes(x))
      return { item: itemDeObra(o, c), img: undefined }
    })

  return (
    <>
      <SiteHeader />

      <FichaHero
        img={portada}
        alt={t.titulo}
        volver={{ href: '/#obras', label: 'Obras terminadas' }}
        kicker={`Obra terminada · ${t.localidad}`}
        titulo={t.titulo}
        direccion={`${t.direccion}, ${t.localidad}`}
        chips={[...cats, ...(destino ? [destino] : [])]}
        datos={datos}
      />

      {capitulos.map(({ eq, cat, fotos }, i) => (
        <EquipoCapitulo
          key={i}
          eyebrow={varios ? `Equipo ${i + 1} de ${t.equipos.length}` : 'El equipo'}
          categoria={cat}
          titulo={eq.resumen}
          datos={varios ? datosFicha({ paradas: eq.paradas, cargaUtilKg: eq.cargaUtilKg, velocidadMpm: eq.velocidadMpm }) : []}
          detalle={eq.detalle}
          fotos={fotos}
          tituloGaleria={cat ? `${t.titulo} — ${cat}` : t.titulo}
          alt={i % 2 === 1}
        />
      ))}

      <FichaCierre
        pregunta={
          <>
            ¿Tenés una obra con un <span className="orange">requerimiento similar?</span>
          </>
        }
        bajada="Te asesoramos desde el primer contacto: relevamiento, proyecto, fabricación, instalación y puesta en marcha."
        relacionadasTitulo={
          <>
            Otras obras de <span className="orange">{(cats[0] ?? 'ADS').toLowerCase()}.</span>
          </>
        }
        relacionadas={relacionadas}
      />

      <Footer />
      <WhatsappFloat />
      <Reveal />
    </>
  )
}
