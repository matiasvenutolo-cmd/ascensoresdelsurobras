import Link from 'next/link'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { ItemCatalogo } from '@/data/catalogo'

/** Tarjeta única para obras y edificios de gran altura (home, catálogo y "otras obras"). */
export function CatalogoCard({
  item,
  img,
  i,
  tag = false,
}: {
  item: ItemCatalogo
  img?: string
  i?: number
  /** Muestra la etiqueta "Gran altura" (y "En obra" si corresponde); solo tiene sentido en el catálogo mezclado. */
  tag?: boolean
}) {
  return (
    <Link
      href={item.href}
      className="ga-card"
      style={i !== undefined ? ({ '--i': i } as CSSProperties) : undefined}
    >
      <Image
        src={img ?? item.img}
        alt={item.titulo}
        fill
        sizes="(max-width: 700px) 46vw, (max-width: 1050px) 31vw, 25vw"
        style={{ objectFit: 'cover' }}
      />
      {tag && item.granAltura && <span className="ga-tag">Gran altura{item.enObra && ' · En obra'}</span>}
      <div className="ga-card-body">
        <strong>{item.linea}</strong>
        <h3>{item.titulo}</h3>
        <span>{item.localidad}</span>
      </div>
    </Link>
  )
}
