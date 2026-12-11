import { SITE } from '@/data/site'
import { WhatsappIcon } from './icons'

export function ContactSection() {
  return (
    <section className="section contact" id="contacto">
      <div className="contact-grid">
        <div>
          <div className="label">Contacto</div>
          <h2 className="section-title">
            Solicitá el <span className="orange">asesoramiento técnico</span> para tu obra.
          </h2>
          <p className="contact-copy">
            El primer paso de una obra nueva o una necesidad de transporte vertical es entender el proyecto.
          </p>
          <div className="contact-actions">
            <a
              className="btn btn-whatsapp"
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsappIcon size={18} />
              WhatsApp
            </a>
            <a className="btn btn-outline-blue" href={`mailto:${SITE.email}`}>
              Mail
            </a>
          </div>
        </div>
        <aside className="contact-card">
          <div className="contact-row">
            <span>Mail</span>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div className="contact-row">
            <span>WhatsApp</span>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
              {SITE.telefono}
            </a>
          </div>
          <div className="contact-row">
            <span>Planta industrial / Depósito</span>
            <strong>{SITE.direccion}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}
