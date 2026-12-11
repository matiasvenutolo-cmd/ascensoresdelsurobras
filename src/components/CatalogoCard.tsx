import Link from 'next/link'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { ItemCatalogo } from '@/data/catalogo'
import { categoriaPorSlug } from '@/data/categorias'

/** Tarjeta única para obras y edificios de altura (home, catálogo y "otras obras"). */
export function CatalogoCard({
  item,
  img,
  i,
  tag = false,
  subtipo,
}: {
  item: ItemCatalogo
  img?: string
  i?: number
  /** Etiqueta arriba: "Edificio de altura" (amarilla) o el tipo de equipo (blanca). Para el catálogo mezclado. */
  tag?: boolean
  /** Tipo filtrado: la etiqueta muestra solo ese tipo. */
  subtipo?: string | null
}) {
  const tipos = item.granAltura
    ? []
    : (subtipo ? [subtipo] : item.categorias).map((c) => categoriaPorSlug(c)?.singular).filter(Boolean)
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
      {tag && (
        <div className="ga-tags">
          {item.granAltura ? (
            <span className="ga-tag">Edificio de altura</span>
          ) : (
            <>
              {tipos.map((t) => (
                <span className="ga-tag ga-tag-tipo" key={t}>
                  {t}
                </span>
              ))}
              {/* En celular se ve solo el primer tipo y este contador. */}
              {tipos.length > 1 && <span className="ga-tag ga-tag-tipo ga-tag-mas">+{tipos.length - 1}</span>}
            </>
          )}
        </div>
      )}
      <div className="ga-card-body">
        <strong>{item.linea}</strong>
        <h3>{item.titulo}</h3>
        <span>{item.localidad}</span>
      </div>
    </Link>
  )
}
