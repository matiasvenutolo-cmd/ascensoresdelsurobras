import { TRABAJOS, cantidadEquipos, portadaDe, type Trabajo } from './trabajos'
import { EDIFICIOS_ALTURA, cantidadAscensores, fachadaDe, type EdificioAltura } from './edificiosAltura'
import { CATEGORIAS, GRUPOS } from './categorias'
import { juntar } from './ficha'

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
  /** Línea destacada de la tarjeta: paradas · equipos · velocidad. */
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

/** Datos de la obra para la tarjeta (el tipo de equipo va en la etiqueta blanca). */
export const lineaObra = (t: Trabajo) => {
  const paradas = compacto(t.equipos.map((eq) => eq.paradas))
  const n = t.equipos.reduce((s, eq) => s + cantidadEquipos(eq), 0)
  const vel = juntar(t.equipos.map((eq) => eq.velocidadMpm))
  return [
    paradas ? `${paradas} paradas` : null,
    n ? `${n} ${n === 1 ? 'equipo' : 'equipos'}` : null,
    // Con equipos de distinta velocidad, la tarjeta no la muestra (queda en la ficha).
    typeof vel === 'number' ? `${vel} m/min` : null,
  ]
    .filter(Boolean)
    .join(' · ')
}

/** Para la tarjeta: un valor, "2 y 11", o un rango "3 a 8" cuando son más de dos. */
function compacto(valores: (number | string | undefined)[]) {
  const nums = [...new Set(valores.flatMap((v) => String(v ?? '').match(/\d+/g)?.map(Number) ?? []))].sort((a, b) => a - b)
  if (nums.length === 0) return undefined
  if (nums.length === 1) return String(nums[0])
  if (nums.length === 2) return `${nums[0]} y ${nums[1]}`
  return `${nums[0]} a ${nums[nums.length - 1]}`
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
  linea: lineaObra(t),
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
  linea: lineaEdificio(e),
})

/**
 * Catálogo de "Obras terminadas": primero las obras (en el orden de prioridad del cliente), después las torres
 * terminadas. Las torres en obra se ven solo en la sección de gran altura.
 */
export const CATALOGO: ItemCatalogo[] = [
  ...TRABAJOS.map((t) => itemDeObra(t)),
  ...EDIFICIOS_ALTURA.filter((e) => e.estado === 'terminado').map(itemDeEdificio),
]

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
