import { CONTACT } from '../data'
import Reveal from './Reveal'
import { ArrowUpRight } from './Icons'

export default function Contact() {
  return (
    <section id="contacto" className="contact" aria-labelledby="contacto-title">
      <span className="contact__watermark" aria-hidden="true">
        Carlos
      </span>

      <div className="shell">
        <div className="contact__layout">
          <div className="contact__intro">
            <Reveal className="contact__label">
              <span>04</span>
              Contacto
            </Reveal>

            <Reveal as="h2" id="contacto-title" className="contact__title" delay={80}>
              Hablemos de <em>tu proyecto.</em>
            </Reveal>

            <Reveal delay={140} className="contact__note">
              <p>Respondo personalmente. Contame qué tenés en mente.</p>
              <a className="contact__cta" href={`mailto:${CONTACT.email}`}>
                Escribime
                <ArrowUpRight />
              </a>
            </Reveal>
          </div>

          <Reveal delay={180} className="contact__details">
            <div>
              <span>Nombre</span>
              <p>{CONTACT.name}</p>
            </div>
            <div>
              <span>Dirección</span>
              <p>{CONTACT.address}</p>
            </div>
            <div>
              <span>Email</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
            <div>
              <span>Celular</span>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {CONTACT.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
