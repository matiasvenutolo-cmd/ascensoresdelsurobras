import type { Equipo } from './trabajos'

export type EdificioAltura = {
  slug: string
  nombre: string
  direccion: string
  localidad: string
  /** Número, o texto cuando los equipos tienen distinta cantidad (ej. "20 y 21"). */
  paradas: number | string
  /** Confirmado por el cliente el 07/12/2026. Las torres en obra tienen solo fotos del frente. */
  estado: 'terminado' | 'en-obra'
  /** Fotos del edificio desde la calle: edificio-1.jpg, edificio-2.jpg… (la 1 es la portada). */
  fotosEdificio: number
  /** Fotos de los ascensores instalados: ascensor-1.jpg, ascensor-2.jpg… */
  fotosAscensores: number
  equipo: Equipo
}

// Fotos en public/images/gran-altura/<slug>/. Datos técnicos: fichas del cliente (diciembre 2026).
// Orden: primero las terminadas, después las que están en obra (en el orden del listado del cliente).
export const EDIFICIOS_ALTURA: EdificioAltura[] = [
  {
    slug: 'talcahuano-n-370',
    nombre: 'Talcahuano N° 370',
    direccion: 'Talcahuano N° 370',
    localidad: 'Banfield',
    paradas: 25,
    estado: 'terminado',
    fotosEdificio: 3,
    fotosAscensores: 10,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 25,
      cargaUtilKg: '600 y 750',
      velocidadMpm: 120,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: 'moreno-n-233',
    nombre: 'Moreno N° 233',
    direccion: 'Moreno N° 233',
    localidad: 'Lanús Oeste',
    paradas: '20 y 21',
    estado: 'terminado',
    fotosEdificio: 4,
    fotosAscensores: 5,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: '20 y 21',
      cargaUtilKg: 450,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina y pisos exteriores táctil.',
    },
  },
  {
    slug: 'av-meeks-n-398',
    nombre: 'Av. Meeks N° 398',
    direccion: 'Avenida Meeks N° 398',
    localidad: 'Lomas de Zamora',
    paradas: 20,
    estado: 'terminado',
    fotosEdificio: 2,
    fotosAscensores: 12,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 20,
      cargaUtilKg: 450,
      velocidadMpm: 105,
      detalle:
        'Terminación de cabina en acero inoxidable. Puertas de 2 hojas en acero inoxidable en todos los pisos. Botonera de cabina inoxidable.',
    },
  },
  {
    slug: 'liniers-n-33-35',
    nombre: 'Liniers N° 33-35',
    direccion: 'Liniers N° 33-35',
    localidad: 'Temperley',
    paradas: 20,
    estado: 'terminado',
    fotosEdificio: 2,
    fotosAscensores: 12,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 20,
      cargaUtilKg: 450,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: 'valentin-vergara-n-1315',
    nombre: 'Valentín Vergara N° 1315',
    direccion: 'Valentín Vergara N° 1315',
    localidad: 'Banfield',
    paradas: 19,
    estado: 'terminado',
    fotosEdificio: 2,
    fotosAscensores: 8,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 19,
      cargaUtilKg: 450,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina inoxidable.',
    },
  },
  {
    slug: 'o-higgins-n-1534',
    nombre: "O'Higgins N° 1534",
    direccion: "O'Higgins N° 1534",
    localidad: 'Lanús Este',
    paradas: 17,
    estado: 'terminado',
    fotosEdificio: 3,
    fotosAscensores: 6,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 17,
      cargaUtilKg: 450,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: 'sarmiento-n-1512',
    nombre: 'Sarmiento N° 1512',
    direccion: 'Sarmiento N° 1512',
    localidad: 'Lanús Este',
    paradas: 17,
    estado: 'terminado',
    fotosEdificio: 2,
    fotosAscensores: 7,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 17,
      cargaUtilKg: 450,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: 'carlos-tejedor-n-28',
    nombre: 'Carlos Tejedor N° 28',
    direccion: 'Carlos Tejedor N° 28',
    localidad: 'Lanús Oeste',
    paradas: 21,
    estado: 'en-obra',
    fotosEdificio: 3,
    fotosAscensores: 0,
    equipo: {
      resumen: 'Instalación de tres ascensores',
      paradas: 21,
      cargaUtilKg: 750,
      velocidadMpm: 105,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: 'rivadavia-n-283',
    nombre: 'Rivadavia N° 283',
    direccion: 'Rivadavia N° 283',
    localidad: 'Temperley',
    paradas: 19,
    estado: 'en-obra',
    fotosEdificio: 2,
    fotosAscensores: 0,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 19,
      cargaUtilKg: 450,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: 'llavallol-n-230',
    nombre: 'Llavallol N° 230',
    direccion: 'Llavallol N° 230',
    localidad: 'Lanús Oeste',
    paradas: 22,
    estado: 'en-obra',
    fotosEdificio: 3,
    fotosAscensores: 0,
    equipo: {
      resumen: 'Instalación de cuatro ascensores',
      paradas: 22,
      cargaUtilKg: 450,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: 'gobernador-irigoyen-n-274',
    nombre: 'Gobernador Irigoyen N° 274',
    direccion: 'Gobernador Irigoyen N° 274',
    localidad: 'Lanús Oeste',
    paradas: 21,
    estado: 'en-obra',
    fotosEdificio: 3,
    fotosAscensores: 0,
    equipo: {
      resumen: 'Instalación de dos ascensores',
      paradas: 21,
      cargaUtilKg: 450,
      velocidadMpm: 105,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  },
  {
    slug: '20-de-septiembre-n-4060',
    nombre: '20 de Septiembre N° 4060',
    direccion: '20 de Septiembre N° 4060, esq. Carlos Tejedor',
    localidad: 'Lanús Oeste',
    paradas: '20 y 21',
    estado: 'en-obra',
    fotosEdificio: 4,
    fotosAscensores: 0,
    equipo: {
      resumen: 'Instalación de cuatro ascensores',
      paradas: '20 y 21',
      cargaUtilKg: 600,
      velocidadMpm: 90,
      detalle:
        'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
    },
  }
]

export const edificioPorSlug = (slug: string) => EDIFICIOS_ALTURA.find((e) => e.slug === slug)

export const fachadaDe = (e: EdificioAltura) => `/images/gran-altura/${e.slug}/edificio-1.jpg`

export const fotosEdificioDe = (e: EdificioAltura) =>
  Array.from({ length: e.fotosEdificio }, (_, i) => `/images/gran-altura/${e.slug}/edificio-${i + 1}.jpg`)

export const fotosAscensoresDe = (e: EdificioAltura) =>
  Array.from({ length: e.fotosAscensores }, (_, i) => `/images/gran-altura/${e.slug}/ascensor-${i + 1}.jpg`)

const NUMEROS: Record<string, number> = { un: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 }

/** Cantidad de ascensores según el resumen de la ficha ("Instalación de dos ascensores"). */
export const cantidadAscensores = (e: EdificioAltura) => {
  const palabra = e.equipo.resumen.match(/de (\w+) ascensor/)?.[1]
  return palabra ? (NUMEROS[palabra] ?? Number(palabra)) : undefined
}

export const ESTADO_LABEL: Record<EdificioAltura['estado'], string> = {
  terminado: 'Terminado',
  'en-obra': 'En obra',
}
