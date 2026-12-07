import { TRABAJOS, portadaDe, type Trabajo } from './trabajos'
import { EDIFICIOS_ALTURA, cantidadAscensores, fachadaDe, type EdificioAltura } from './edificiosAltura'
import { CATEGORIAS, GRUPOS, categoriaPorSlug } from './categorias'

/** Una tarjeta del catálogo: una obra terminada o un edificio de gran altura. */
export type ItemCatalogo = {
  id: string
  href: string
  titulo: string
  localidad: string
  img: string
  /** Portada específica cuando se filtra por un tipo de equipo (obras con equipos de distinto tipo). */
  imgPorCategoria: Record<string, string>
  categorias: string[]
  granAltura: boolean
  /** Torre de gran altura todavía en obra. */
  enObra: boolean
  /** Línea destacada de la tarjeta: tipos de equipo, o paradas · ascensores · velocidad. */
  linea: string
}

/** Las torres de gran altura (17 a 25 paradas, 90 a 120 m/min) son ascensores electromecánicos. */
const CATEGORIA_GRAN_ALTURA = 'ascensores-electromecanicos'

export const lineaEdificio = (e: EdificioAltura) => {
  const n = cantidadAscensores(e)
  return [
    `${e.paradas} paradas`,
    n ? `${n} ${n === 1 ? 'ascensor' : 'ascensores'}` : null,
    e.equipo.velocidadMpm ? `${e.equipo.velocidadMpm} m/min` : null,
  ]
    .filter(Boolean)
    .join(' · ')
}

export const itemDeObra = (t: Trabajo, categoria?: string): ItemCatalogo => ({
  id: `obra-${t.slug}`,
  href: `/trabajos/${t.slug}`,
  titulo: t.titulo,
  localidad: t.localidad,
  img: portadaDe(t, categoria),
  imgPorCategoria: Object.fromEntries(t.categorias.map((c) => [c, portadaDe(t, c)])),
  categorias: t.categorias,
  granAltura: false,
  enObra: false,
  linea: t.categorias.map((c) => categoriaPorSlug(c)?.corto).filter(Boolean).join(' · '),
})

export const itemDeEdificio = (e: EdificioAltura): ItemCatalogo => ({
  id: `ga-${e.slug}`,
  href: `/gran-altura/${e.slug}`,
  titulo: e.nombre,
  localidad: e.localidad,
  img: fachadaDe(e),
  imgPorCategoria: {},
  categorias: [CATEGORIA_GRAN_ALTURA],
  granAltura: true,
  enObra: e.estado === 'en-obra',
  linea: lineaEdificio(e),
})

/** Catálogo completo: primero las obras (en el orden de prioridad del cliente), después las torres. */
export const CATALOGO: ItemCatalogo[] = [...TRABAJOS.map((t) => itemDeObra(t)), ...EDIFICIOS_ALTURA.map(itemDeEdificio)]

export type Filtro = { slug: string; nombre: string; subtipos?: { slug: string; nombre: string }[] }

/** Filtros: las tres familias que definió el cliente, más gran altura. Solo tipos con obras cargadas. */
export const FILTROS: Filtro[] = [
  ...GRUPOS.map((g) => {
    const subtipos = CATEGORIAS.filter(
      (c) => c.grupo === g.slug && CATALOGO.some((it) => it.categorias.includes(c.slug)),
    ).map((c) => ({ slug: c.slug, nombre: c.corto }))
    return { slug: g.slug, nombre: g.nombre, subtipos: subtipos.length > 1 ? subtipos : undefined }
  }),
  { slug: 'gran-altura', nombre: 'Gran altura' },
]

/** Para el filtro de familia: a qué grupo pertenece cada categoría. */
export const GRUPO_DE: Record<string, string> = Object.fromEntries(CATEGORIAS.map((c) => [c.slug, c.grupo]))
