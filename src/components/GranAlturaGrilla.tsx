'use client'

import { useState } from 'react'
import { CatalogoCard } from './CatalogoCard'
import type { ItemCatalogo } from '@/data/catalogo'

type Estado = 'terminado' | 'en-obra'

const GRUPOS: { estado: Estado; nombre: string }[] = [
  { estado: 'terminado', nombre: 'Terminados' },
  { estado: 'en-obra', nombre: 'En obra' },
]

/** Torres de gran altura en dos grupos (pedido del cliente), con el mismo filtro que el catálogo de obras. */
export function GranAlturaGrilla({ torres }: { torres: { estado: Estado; item: ItemCatalogo }[] }) {
  const [estado, setEstado] = useState<Estado>('terminado')
  const visibles = torres.filter((t) => t.estado === estado)

  return (
    <div className="cat">
      <div className="cat-filtros ga-filtros" role="group" aria-label="Filtrar torres por estado">
        {GRUPOS.map((g) => (
          <button
            key={g.estado}
            type="button"
            className={`cat-chip${estado === g.estado ? ' is-on' : ''}`}
            aria-pressed={estado === g.estado}
            onClick={() => setEstado(g.estado)}
          >
            {g.nombre}
            <small>{torres.filter((t) => t.estado === g.estado).length}</small>
          </button>
        ))}
      </div>
      <div className="ga-grid cat-grid" key={estado}>
        {visibles.map((t, i) => (
          <CatalogoCard item={t.item} key={t.item.id} i={i} />
        ))}
      </div>
    </div>
  )
}
