import Link from 'next/link'
import Image from 'next/image'
import { ESTADO_LABEL, fachadaDe, type EdificioAltura } from '@/data/edificiosAltura'

export function GaCard({ e }: { e: EdificioAltura }) {
  return (
    <Link href={`/gran-altura/${e.slug}`} className="ga-card">
      <Image src={fachadaDe(e)} alt={`Fachada de ${e.nombre}`} fill sizes="(max-width: 700px) 46vw, 25vw" style={{ objectFit: 'cover' }} />
      {e.estado && <span className={`ga-estado ga-estado-${e.estado}`}>{ESTADO_LABEL[e.estado]}</span>}
      <div className="ga-card-body">
        <strong>{e.paradas} paradas</strong>
        <h3>{e.nombre}</h3>
        <span>{e.localidad}</span>
      </div>
    </Link>
  )
}
