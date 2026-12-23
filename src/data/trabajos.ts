export type Equipo = {
  resumen: string
  /** Número, o texto cuando el equipo combina valores (ej. "9 y 10"). */
  paradas?: number | string
  cargaUtilKg?: number | string
  velocidadMpm?: number
  detalle?: string
  /** Slug de categorías.ts. Hace falta cuando una obra tiene equipos de distinto tipo. */
  categoria?: string
  /** Números de archivo (1.jpg, 2.jpg…) de la carpeta de la obra que muestran este equipo. */
  fotos?: number[]
}

export type Trabajo = {
  slug: string
  titulo: string
  direccion: string
  localidad: string
  categorias: string[]
  tipoEdificio?: string
  fotos: number
  equipos: Equipo[]
}

const rango = (desde: number, hasta: number) => Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i)

// Fotos: material entregado por el cliente en diciembre 2026 (carpeta de Drive), una carpeta por equipo.
// Orden: primero las obras que el cliente marcó como prioritarias, después el resto.
export const TRABAJOS: Trabajo[] = [
  // Obra nueva enviada por el cliente el 23/12/2026 (fotos del 18/12/2026).
  {
    slug: 'salta-n-1652',
    titulo: 'Salta N° 1652',
    direccion: 'Salta N° 1652',
    localidad: 'Lanús Este',
    categorias: ['ascensores-sin-sala-de-maquinas'],
    fotos: 11,
    equipos: [
      {
        resumen: 'Instalación de un ascensor sin sala de máquinas',
        paradas: 9,
        cargaUtilKg: 450,
        velocidadMpm: 60,
        detalle:
          'A cables de acero. Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina vidriada con módulos físicos.',
      },
    ],
  },
  {
    slug: 'riobamba-n-147',
    titulo: 'Riobamba N° 147',
    direccion: 'Riobamba N° 147',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos', 'monta-vehiculos'],
    fotos: 15,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 11,
        cargaUtilKg: 600,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(1, 9),
      },
      {
        resumen: 'Instalación de un monta vehículo',
        paradas: 2,
        cargaUtilKg: 2500,
        velocidadMpm: 10,
        detalle:
          '3 accesos. Doble pistón lateral, relación 1:1. Terminación de cabina en epoxi. Doble botonera de cabina aplicada inoxidable. Paños laterales hasta 1600 mm. Piso en chapa estampada tipo semilla de melón.',
        categoria: 'monta-vehiculos',
        fotos: rango(10, 15),
      },
    ],
  },
  {
    slug: 'moreno-n-335',
    titulo: 'Moreno N° 335',
    direccion: 'Moreno N° 335',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos', 'monta-vehiculos'],
    fotos: 12,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 14,
        cargaUtilKg: 450,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(1, 8),
      },
      {
        resumen: 'Instalación de un monta vehículo',
        paradas: 2,
        cargaUtilKg: 3000,
        velocidadMpm: 10,
        detalle:
          '3 accesos. Pistón central enterrado. Terminación de cabina en epoxi. Doble botonera de cabina aplicada inoxidable. Paños laterales hasta 1600 mm. Piso en chapa estampada tipo semilla de melón.',
        categoria: 'monta-vehiculos',
        fotos: rango(9, 12),
      },
    ],
  },
  {
    slug: 'bolivar-n-2357-hotel-fatsa',
    titulo: 'Bolívar N° 2357 — Hotel FATSA',
    direccion: 'Bolívar N° 2357',
    localidad: 'Mar del Plata',
    categorias: ['ascensores-electromecanicos', 'ascensores-hidraulicos', 'monta-platos-papeles'],
    tipoEdificio: 'hotel',
    fotos: 13,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 8,
        cargaUtilKg: 1050,
        velocidadMpm: 90,
        detalle:
          'Terminación de cabina con frente y detalles en acero inoxidable anti vandálico. Puertas de 2 hojas en acero inoxidable anti vandálico en todos los pisos. Doble botonera de cabina inoxidable.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(1, 4),
      },
      {
        resumen: 'Instalación de un ascensor',
        paradas: 5,
        cargaUtilKg: 675,
        velocidadMpm: 42,
        detalle:
          'Terminación de cabina panorámica en acero inoxidable. Puertas de 2 hojas vidriadas / panorámicas en acero inoxidable en todos los pisos. Botonera de cabina inoxidable.',
        categoria: 'ascensores-hidraulicos',
        fotos: rango(5, 9),
      },
      {
        resumen: 'Instalación de un montacargas tipo monta platos',
        paradas: 3,
        cargaUtilKg: 100,
        velocidadMpm: 18,
        detalle: 'Terminación de cabina y puertas tipo guillotina en acero inoxidable.',
        categoria: 'monta-platos-papeles',
        fotos: rango(10, 13),
      },
    ],
  },
  {
    slug: 'perdriel-n-74-hospital-britanico',
    titulo: 'Perdriel N° 74 — Hospital Británico',
    direccion: 'Perdriel N° 74',
    localidad: 'Capital Federal',
    categorias: ['ascensores-electromecanicos'],
    tipoEdificio: 'salud',
    fotos: 9,
    equipos: [
      {
        resumen: 'Instalación de dos ascensores',
        paradas: 6,
        cargaUtilKg: 750,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina en acero inoxidable. Puertas de 2 hojas en acero inoxidable en todos los pisos. Botonera de cabina inoxidable.',
      },
    ],
  },
  {
    slug: 'av-san-martin-n-4747-famiq-srl',
    titulo: 'Av. San Martín N° 4747 — FAMIQ SRL',
    direccion: 'Avenida San Martín N° 4747',
    localidad: 'Capital Federal',
    categorias: ['ascensores-electromecanicos'],
    tipoEdificio: 'industrial',
    fotos: 6,
    equipos: [
      {
        resumen: 'Instalación de dos ascensores en batería',
        paradas: 8,
        cargaUtilKg: 900,
        velocidadMpm: 60,
        detalle: 'Terminación de cabina y puertas de 3 hojas en acero inoxidable anti vandálico especial.',
      },
    ],
  },
  {
    slug: 'moreno-n-244',
    titulo: 'Moreno N° 244',
    direccion: 'Moreno N° 244',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos'],
    fotos: 7,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 14,
        cargaUtilKg: 600,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
      },
    ],
  },
  {
    slug: 'skf-tortuguitas',
    titulo: 'SKF Tortuguitas',
    direccion: 'Ruta 8 KM 36,50 (Panamericana Ramal Pilar)',
    localidad: 'Tortuguitas',
    categorias: ['ascensores-electromecanicos'],
    tipoEdificio: 'industrial',
    fotos: 9,
    equipos: [
      {
        resumen: 'Instalación de dos ascensores en batería (N° 1 y 2)',
        paradas: 3,
        cargaUtilKg: 750,
        velocidadMpm: 60,
        detalle: 'Terminación de cabina y puertas de 2 hojas en acero inoxidable.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(1, 5),
      },
      {
        resumen: 'Instalación de un ascensor (N° 3)',
        paradas: 3,
        cargaUtilKg: 1200,
        velocidadMpm: 30,
        detalle: 'Relación 2:1. Terminación de cabina y puertas de 3 hojas en acero inoxidable.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(6, 9),
      },
    ],
  },
  {
    slug: 'sanchez-de-loria-n-2364',
    titulo: 'Sánchez de Loria N° 2364 — Sede Central del IUDPT',
    direccion: 'Sánchez de Loria N° 2364',
    localidad: 'Capital Federal',
    categorias: ['ascensores-electromecanicos'],
    fotos: 8,
    equipos: [
      {
        resumen: 'Instalación de tres ascensores',
        paradas: '9 y 10',
        cargaUtilKg: '600 y 450',
        velocidadMpm: 60,
        detalle:
          'Dos equipos de 9 paradas (600 kg) y uno de 10 paradas (450 kg). Terminación de cabina en acero inoxidable. Puertas de 2 hojas en acero inoxidable en todos los pisos. Botonera de cabina inoxidable.',
      },
    ],
  },
  {
    slug: 'venezuela-n-1278-ascensores-n-1-y-2',
    titulo: 'Venezuela N° 1278 — Instituto de Enseñanza de Nivel Superior FATSA',
    direccion: 'Venezuela N° 1278',
    localidad: 'Capital Federal',
    categorias: ['ascensores-electromecanicos', 'monta-platos-papeles'],
    fotos: 20,
    equipos: [
      {
        resumen: 'Instalación de dos ascensores en batería',
        paradas: 4,
        cargaUtilKg: 1200,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina y puertas de 3 hojas en acero inoxidable anti vandálico. Bajo techo especial a pedido del cliente. Dentro de estructura auto portante en caño estructural.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(1, 18),
      },
      {
        resumen: 'Instalación de un montacargas tipo monta platos',
        paradas: 2,
        cargaUtilKg: 100,
        velocidadMpm: 18,
        detalle: 'Doble acceso a 180°. Terminación de cabina y puertas tipo guillotina en acero inoxidable.',
        categoria: 'monta-platos-papeles',
        fotos: rango(19, 20),
      },
    ],
  },
  {
    slug: '2-de-mayo-n-2831',
    titulo: '2 de Mayo N° 2831',
    direccion: '2 de Mayo N° 2831',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos', 'monta-vehiculos'],
    fotos: 10,
    equipos: [
      {
        resumen: 'Instalación de dos ascensores',
        paradas: 13,
        cargaUtilKg: 600,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina y puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(1, 4),
      },
      {
        resumen: 'Instalación de un monta vehículo',
        paradas: 2,
        cargaUtilKg: 2500,
        velocidadMpm: 10,
        detalle:
          '3 accesos. Pistón central enterrado. Terminación de cabina en epoxi. Doble botonera de cabina aplicada inoxidable. Paños laterales hasta 1600 mm. Piso en chapa estampada tipo semilla de melón.',
        categoria: 'monta-vehiculos',
        fotos: rango(5, 10),
      },
    ],
  },
  {
    slug: 'carlos-tejedor-n-158',
    titulo: 'Carlos Tejedor N° 158',
    direccion: 'Carlos Tejedor N° 158',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos'],
    fotos: 5,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 11,
        cargaUtilKg: 450,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina en acero inoxidable. Puertas de 2 hojas en acero inoxidable en todos los pisos. Botonera de cabina táctil.',
      },
    ],
  },
  {
    slug: 'carlos-tejedor-n-341',
    titulo: 'Carlos Tejedor N° 341',
    direccion: 'Carlos Tejedor N° 341',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos'],
    fotos: 5,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 13,
        cargaUtilKg: 750,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
      },
    ],
  },
  {
    slug: 'doctor-melo-n-2828',
    titulo: 'Doctor Melo N° 2828',
    direccion: 'Doctor Melo N° 2828',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos'],
    fotos: 5,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 13,
        cargaUtilKg: 600,
        velocidadMpm: 60,
        detalle:
          'Doble acceso a 180°. Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
      },
    ],
  },
  {
    slug: 'gobernador-irigoyen-n-122',
    titulo: 'Gobernador Irigoyen N° 122',
    direccion: 'Gobernador Irigoyen N° 122',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos', 'monta-vehiculos'],
    fotos: 12,
    equipos: [
      {
        resumen: 'Instalación de un monta vehículo',
        paradas: 2,
        cargaUtilKg: 2500,
        velocidadMpm: 10,
        detalle:
          '3 accesos. Pistón central enterrado. Terminación de cabina en epoxi. Doble botonera de cabina aplicada inoxidable. Paños laterales hasta 1600 mm. Piso en chapa estampada tipo semilla de melón.',
        categoria: 'monta-vehiculos',
        fotos: rango(1, 8),
      },
      {
        resumen: 'Instalación de un ascensor',
        paradas: 12,
        cargaUtilKg: 450,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina y puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
        categoria: 'ascensores-electromecanicos',
        fotos: rango(9, 12),
      },
    ],
  },
  {
    slug: 'llavallol-n-66',
    titulo: 'Llavallol N° 66',
    direccion: 'Llavallol N° 66',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos'],
    fotos: 5,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 11,
        cargaUtilKg: 450,
        velocidadMpm: 60,
        detalle: 'Terminación de cabina y puertas de 2 hojas en acero inoxidable.',
      },
    ],
  },
  {
    slug: 'llavallol-n-361',
    titulo: 'Llavallol N° 361',
    direccion: 'Llavallol N° 361',
    localidad: 'Lanús Oeste',
    categorias: ['ascensores-electromecanicos'],
    fotos: 10,
    equipos: [
      {
        resumen: 'Instalación de dos ascensores',
        paradas: 12,
        cargaUtilKg: 450,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas en acero inoxidable en Planta Baja, resto de los pisos en epoxi. Botonera de cabina táctil.',
      },
    ],
  },
  {
    slug: 'ayacucho-n-873-coelpla-sudamericana',
    titulo: 'Ayacucho N° 873 — Coelpla Sudamericana',
    direccion: 'Ayacucho N° 873',
    localidad: 'Lanús Este',
    categorias: ['ascensores-hidraulicos'],
    tipoEdificio: 'corporativo',
    fotos: 9,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 2,
        cargaUtilKg: 450,
        velocidadMpm: 30,
        detalle:
          'Terminación de cabina con frente y detalles en acero inoxidable. Puertas de 2 hojas acristaladas en acero inoxidable en todos los pisos. Botonera de cabina táctil.',
      },
    ],
  },
  {
    slug: 'esmeralda-n-1212-cancilleria',
    titulo: 'Esmeralda N° 1212 — Cancillería',
    direccion: 'Esmeralda N° 1212',
    localidad: 'Capital Federal',
    categorias: ['ascensores-hidraulicos'],
    tipoEdificio: 'corporativo',
    fotos: 7,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 2,
        cargaUtilKg: 450,
        velocidadMpm: 30,
        detalle: 'Cabina panorámica. Terminación de cabina y puertas de 2 hojas en acero inoxidable.',
      },
    ],
  },
  {
    slug: 'carlos-calvo-n-2560',
    titulo: 'Carlos Calvo N° 2560 — PYAT S.A.',
    direccion: 'Carlos Calvo N° 2560',
    localidad: 'Capital Federal',
    categorias: ['ascensores-hidraulicos'],
    tipoEdificio: 'corporativo',
    fotos: 6,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 2,
        cargaUtilKg: 450,
        velocidadMpm: 30,
        detalle: 'Doble acceso a 180°. Terminación de cabina y puertas de 2 hojas en acero inoxidable.',
      },
    ],
  },
  {
    slug: '25-de-mayo-n-2058-uom',
    titulo: '25 de Mayo N° 2058 — UOM',
    direccion: '25 de Mayo N° 2058',
    localidad: 'San Martín',
    categorias: ['monta-camillero'],
    fotos: 8,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 5,
        cargaUtilKg: 900,
        velocidadMpm: 60,
        detalle:
          'Terminación de cabina en acero inoxidable. Puertas de 2 hojas en acero inoxidable en todos los pisos. Botonera de cabina inoxidable.',
      },
    ],
  },
  {
    slug: 'coronel-delia-n-1551-sala-salud',
    titulo: 'Coronel Delia N° 1551 — Sala Salud',
    direccion: 'Coronel Delia N° 1551',
    localidad: 'Lanús Oeste',
    categorias: ['monta-camillero'],
    tipoEdificio: 'salud',
    fotos: 6,
    equipos: [
      {
        resumen: 'Instalación de un ascensor tipo camillero',
        paradas: 2,
        cargaUtilKg: 900,
        velocidadMpm: 30,
        detalle: 'Terminación de cabina y puertas de 2 hojas en acero inoxidable. Botonera de cabina estándar inoxidable.',
      },
    ],
  },
  {
    slug: 'margarita-weild-n-1409',
    titulo: 'Margarita Weild N° 1409',
    direccion: 'Margarita Weild N° 1409',
    localidad: 'Lanús Este',
    categorias: ['monta-vehiculos'],
    fotos: 6,
    equipos: [
      {
        resumen: 'Instalación de un monta vehículo',
        paradas: 2,
        cargaUtilKg: 2500,
        velocidadMpm: 10,
        detalle:
          '3 accesos. Doble pistón lateral, relación 1:1. Terminación de cabina en epoxi. Doble botonera de cabina aplicada inoxidable. Paños laterales hasta 1600 mm. Piso en chapa estampada tipo semilla de melón.',
      },
    ],
  },
  {
    slug: 'sarmiento-n-1512',
    titulo: 'Sarmiento N° 1512',
    direccion: 'Sarmiento N° 1512',
    localidad: 'Lanús Este',
    categorias: ['monta-vehiculos'],
    fotos: 3,
    equipos: [
      {
        resumen: 'Instalación de un monta vehículo',
        paradas: 4,
        cargaUtilKg: 2500,
        velocidadMpm: 10,
        detalle:
          'Pistón central enterrado. Terminación de cabina en epoxi. Doble botonera de cabina aplicada inoxidable. Paños laterales hasta 1600 mm. Piso en chapa estampada tipo semilla de melón.',
      },
    ],
  },
  {
    slug: 'o-higgins-n-365-adsur-s-a',
    titulo: "O'Higgins N° 365 — ADSUR S.A.",
    direccion: "O'Higgins N° 365",
    localidad: 'Lanús Este',
    categorias: ['montacargas'],
    tipoEdificio: 'industrial',
    fotos: 5,
    equipos: [
      {
        resumen: 'Instalación de un ascensor',
        paradas: 2,
        cargaUtilKg: 1500,
        velocidadMpm: 30,
        detalle:
          'Terminación de cabina y puertas de 6 hojas en epoxi. Doble botonera de cabina aplicada inoxidable. Piso de chapa estampada tipo semilla de melón.',
      },
    ],
  },
]

const NUMEROS: Record<string, number> = { un: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 }

/** Cantidad de equipos que describe el resumen ("Instalación de dos ascensores" → 2). */
export const cantidadEquipos = (eq: Equipo) => NUMEROS[eq.resumen.match(/de (\w+)/)?.[1] ?? ''] ?? 1

export const trabajoPorSlug = (slug: string) => TRABAJOS.find((t) => t.slug === slug)

export const fotoDe = (t: Trabajo, n: number) => `/images/trabajos/${t.slug}/${n}.jpg`

export const fotosDe = (t: Trabajo) => Array.from({ length: t.fotos }, (_, i) => fotoDe(t, i + 1))

/** Portada de la obra para una categoría: la primera foto del equipo de ese tipo, si está asignada. */
export const portadaDe = (t: Trabajo, categoria?: string) => {
  const eq = t.equipos.find((e) => e.categoria === categoria && e.fotos?.length)
  return eq ? fotoDe(t, eq.fotos![0]) : fotoDe(t, 1)
}
