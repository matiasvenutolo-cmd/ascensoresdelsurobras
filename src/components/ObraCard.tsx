import Link from 'next/link'
import Image from 'next/image'
import { portadaDe, type Trabajo } from '@/data/trabajos'
import { categoriaPorSlug } from '@/data/categorias'

export function ObraCard({ t, categoria }: { t: Trabajo; categoria?: string }) {
  const cat = categoriaPorSlug(categoria ?? t.categorias[0])
  return (
    <Link href={`/trabajos/${t.slug}`} className="ga-card">
      <Image src={portadaDe(t, categoria)} alt={t.titulo} fill sizes="(max-width: 700px) 46vw, 25vw" style={{ objectFit: 'cover' }} />
      <div className="ga-card-body">
        {cat && <strong>{cat.nombre}</strong>}
        <h3>{t.titulo}</h3>
        <span>{t.localidad}</span>
      </div>
    </Link>
  )
}
