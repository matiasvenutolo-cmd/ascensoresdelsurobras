import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { CountUp } from '@/components/CountUp'
import type { Dato } from '@/data/ficha'

/** Portada común de todas las fichas: foto a pantalla completa, título, tipo de equipo · destino y datos. */
export function FichaHero({
  img,
  alt,
  volver,
  kicker,
  titulo,
  direccion,
  chips,
  datos,
  extra,
}: {
  img: string
  alt: string
  volver: { href: string; label: string }
  kicker: ReactNode
  titulo: string
  direccion: string
  chips: string[]
  datos: Dato[]
  /** Elemento propio de la ficha sobre la foto (ej. el indicador de piso en gran altura). */
  extra?: ReactNode
}) {
  return (
    <section className="ga-hero">
      <Image src={img} alt={alt} fill priority sizes="100vw" className="ga-hero-img" />
      <div className="ga-hero-shade" />
      {extra}
      <div className="ga-hero-in">
        <Link href={volver.href} className="ga-back">
          ← {volver.label}
        </Link>
        <div className="ga-kicker">{kicker}</div>
        <h1>{titulo}</h1>
        <p className="ga-addr">{direccion}</p>
        {chips.length > 0 && (
          <div className="ob-chips">
            {chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        )}
        {datos.length > 0 && (
          <div className="ga-specs">
            {datos.map((d) => (
              <div key={d.unidad}>
                <b>
                  <CountUp value={d.valor} />
                </b>
                <span>{d.unidad}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
