/**
 * Plantilla única de fichas (obras terminadas y gran altura): los datos se muestran
 * siempre en el mismo orden — equipos · paradas · carga · velocidad.
 */
export type Dato = { valor: number | string; unidad: string }

/** Une los valores distintos de varios equipos: [8, 5, 8] → "8 y 5". Con un solo valor, lo devuelve tal cual. */
export function juntar(valores: (number | string | undefined)[]): number | string | undefined {
  const unicos = [...new Set(valores.filter((v) => v !== undefined && v !== '').map(String))]
  if (unicos.length === 0) return undefined
  if (unicos.length === 1) {
    const n = Number(unicos[0])
    return Number.isFinite(n) ? n : unicos[0]
  }
  return `${unicos.slice(0, -1).join(', ')} y ${unicos[unicos.length - 1]}`
}

export function datosFicha(d: {
  equipos?: number
  equipoSingular?: string
  equipoPlural?: string
  paradas?: number | string
  cargaUtilKg?: number | string
  velocidadMpm?: number | string
}): Dato[] {
  const { equipos, equipoSingular = 'equipo instalado', equipoPlural = 'equipos instalados' } = d
  return [
    equipos ? { valor: equipos, unidad: equipos === 1 ? equipoSingular : equipoPlural } : null,
    d.paradas ? { valor: d.paradas, unidad: 'paradas' } : null,
    d.cargaUtilKg ? { valor: d.cargaUtilKg, unidad: 'kg de carga útil' } : null,
    d.velocidadMpm ? { valor: d.velocidadMpm, unidad: 'metros por minuto' } : null,
  ].filter(Boolean) as Dato[]
}

const DESTINOS: Record<string, string> = {
  hotel: 'Hotel',
  salud: 'Salud',
  industrial: 'Industria',
  corporativo: 'Corporativo',
}

export const destinoLabel = (tipo?: string) => (tipo ? (DESTINOS[tipo] ?? tipo) : undefined)
