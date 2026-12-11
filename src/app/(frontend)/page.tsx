import Image from 'next/image'
import { SiteHeader } from '@/components/SiteHeader'
import { HeroSection } from '@/components/HeroSection'
import { TrustMarquee } from '@/components/TrustMarquee'
import { StatementSection } from '@/components/StatementSection'
import { ObrasCatalogo } from '@/components/ObrasCatalogo'
import { CATALOGO, FILTROS } from '@/data/catalogo'
import { GranAlturaSection } from '@/components/GranAlturaSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'
import { WhatsappFloat } from '@/components/WhatsappFloat'
import { SITE } from '@/data/site'

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="inicio">
        <HeroSection />

        <TrustMarquee />

        <GranAlturaSection />

        <StatementSection />

        {SITE.mostrarProyectoEspecial && (
          <section className="special-band" aria-label="Proyecto especial">
            <div className="special-band-in">
              <Image
                className="special-project-photo"
                src="/images/especial/papa-leon-xiv.jpg"
                alt="Papa León XIV"
                width={208}
                height={240}
              />
              <div>
                <div className="special-project-head">
                  <div className="special-project-kicker">Proyecto especial</div>
                </div>
                <p>El Papa León XIV usó un ascensor de nuestras obras en su visita a Argentina.</p>
              </div>
            </div>
          </section>
        )}

        <section className="section obras-terminadas" id="obras">
          <div className="section-head section-head-solo">
            <div>
              <div className="label">Obras terminadas</div>
              <h2 className="section-title">
                La oferta más amplia de soluciones. <span className="orange">Mirala en obras reales.</span>
              </h2>
              <p className="ga-dato">Algunos ejemplos.</p>
            </div>
          </div>
          <ObrasCatalogo items={CATALOGO} filtros={FILTROS} />
        </section>

        <ContactSection />
      </main>

      <Footer />
      <WhatsappFloat />
    </>
  )
}
