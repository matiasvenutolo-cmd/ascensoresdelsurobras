import Link from 'next/link'
import { HeroVideoEl } from './HeroVideoEl'
import { OpenDrawerButton } from './ContactDrawer'
import { SITE } from '@/data/site'
import { Planos } from './Planos'

export function HeroSection() {
  return (
    <section className="hero">
      <HeroVideoEl />
      <div className="hero-video-overlay" />
      <div className="hero-copy">
        <div>
          <div className="eyebrow">Instalaciones · Obras · Proyectos</div>
          <h1>
            Vendemos <em>calidad</em>, instalamos confianza.
          </h1>
          <p className="hero-intro hero-intro-lead">
            Más de 30 años construyendo confianza con cada cliente: experiencia, seguridad y trabajo bien hecho en cada
            instalación.
          </p>
          <p className="hero-intro hero-intro-sub">
            Asesoramos, diseñamos, proyectamos, fabricamos e instalamos ascensores y montacargas a medida. Una mirada
            integral para resolver el transporte vertical desde el proyecto hasta la puesta en servicio.
          </p>
          <div className="hero-actions">
            <Link href="#obras" className="btn btn-primary">
              Ver obras
            </Link>
            <OpenDrawerButton className="btn btn-ghost">Conversar con un especialista</OpenDrawerButton>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>+{SITE.aniosTrayectoria}</strong>
            <span>Años en el sector</span>
          </div>
          <div className="stat stat-cobertura">
            <strong>
              {SITE.coberturaAmba} · {SITE.coberturaRegion}
            </strong>
            <span>
              Cobertura · {SITE.coberturaAmbaDetalle} · {SITE.coberturaCosta.join(' · ')}
            </span>
          </div>
        </div>
      </div>
      <div className="hero-media">
        <div className="technical-grid" />
        <Planos className="hero-plano" theme="dark" crop="sheet" />
        <div className="hero-index">ADS / OBRAS</div>
      </div>
      <a href="#empresa" className="hero-scroll-cue">
        <span />
        Explorar
      </a>
    </section>
  )
}
