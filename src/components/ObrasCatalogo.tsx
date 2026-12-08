'use client'

import { useMemo, useState } from 'react'
import { CatalogoCard } from './CatalogoCard'
import { GRUPO_DE, type Filtro, type ItemCatalogo } from '@/data/catalogo'

const INICIAL = 12

/** Catálogo único de obras: grilla con filtros por familia (y tipo) de equipo. Cada obra aparece una sola vez. */
export function ObrasCatalogo({ items, filtros }: { items: ItemCatalogo[]; filtros: Filtro[] }) {
  const [familia, setFamilia] = useState('todas')
  const [subtipo, setSubtipo] = useState<string | null>(null)
  const [todas, setTodas] = useState(false)

  const enFamilia = (it: ItemCatalogo, f: string) =>
    f === 'todas' ? true : f === 'gran-altura' ? it.granAltura : it.categorias.some((c) => GRUPO_DE[c] === f)

  const visibles = useMemo(
    () => items.filter((it) => enFamilia(it, familia) && (!subtipo || it.categorias.includes(subtipo))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, familia, subtipo],
  )
  const filtroActual = filtros.find((f) => f.slug === familia)
  const mostradas = todas ? visibles : visibles.slice(0, INICIAL)
  const resto = visibles.length - mostradas.length

  const elegirFamilia = (f: string) => {
    setFamilia(f)
    setSubtipo(null)
    setTodas(false)
  }
  const elegirSubtipo = (s: string | null) => {
    setSubtipo(s)
    setTodas(false)
  }

  return (
    <div className="cat">
      <div className="cat-filtros" role="group" aria-label="Filtrar obras por tipo de equipo">
        {[{ slug: 'todas', nombre: 'Todas' } as Filtro, ...filtros].map((f) => {
          const n = items.filter((it) => enFamilia(it, f.slug)).length
          return (
            <button
              key={f.slug}
              type="button"
              className={`cat-chip${familia === f.slug ? ' is-on' : ''}`}
              aria-pressed={familia === f.slug}
              onClick={() => elegirFamilia(f.slug)}
            >
              {f.nombre}
              <small>{n}</small>
            </button>
          )
        })}
      </div>

      {filtroActual?.subtipos && (
        <div className="cat-subfiltros" role="group" aria-label={`Tipos de ${filtroActual.nombre}`}>
          {[{ slug: null, nombre: 'Todos' }, ...filtroActual.subtipos].map((s) => (
            <button
              key={s.slug ?? 'todos'}
              type="button"
              className={`cat-sub${subtipo === s.slug ? ' is-on' : ''}`}
              aria-pressed={subtipo === s.slug}
              onClick={() => elegirSubtipo(s.slug)}
            >
              {s.nombre}
            </button>
          ))}
        </div>
      )}

      <div className="ga-grid cat-grid" key={`${familia}-${subtipo}`}>
        {mostradas.map((it, i) => (
          <CatalogoCard
            item={it}
            key={it.id}
            i={i % INICIAL}
            tag
            subtipo={subtipo}
            img={subtipo ? it.imgPorCategoria[subtipo] : undefined}
          />
        ))}
      </div>

      {resto > 0 && (
        <div className="cat-mas">
          <button type="button" className="btn btn-outline-blue" onClick={() => setTodas(true)}>
            Ver {resto} {resto === 1 ? 'obra más' : 'obras más'}
          </button>
        </div>
      )}
    </div>
  )
}
