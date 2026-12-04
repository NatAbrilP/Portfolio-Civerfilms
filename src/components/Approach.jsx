import { APPROACH } from '../data'
import Reveal from './Reveal'
import { ArrowRight, ArrowUpRight } from './Icons'

export default function Approach() {
  return (
    <section id="enfoque" className="section approach" aria-labelledby="enfoque-title">
      <div className="shell">
        <div className="section-head">
          <Reveal className="section-head__label">
            <span>03</span>
            Enfoque
          </Reveal>

          <Reveal
            as="h2"
            id="enfoque-title"
            className="section-head__title section-head__title--inline"
            delay={80}
          >
            ¿Cómo <em>trabajo?</em>
          </Reveal>

          <Reveal delay={140} className="section-head__intro">
            <p>
              Tres formas de acercarme a una historia. En todas, la prioridad es
              que te sientas a gusto y que las imágenes tengan aire.
            </p>
          </Reveal>
        </div>

        <div className="approach__list">
          {APPROACH.map((item, index) => (
            <Reveal key={item.title} className="approach__row" delay={index * 60}>
              <span className="approach__num">0{index + 1}</span>
              <h3 className="approach__title">{item.title}</h3>
              <p className="approach__desc">{item.description}</p>
              <ArrowRight className="approach__arrow" />
              <span className="approach__thumb" aria-hidden="true">
                <img
                  src={item.image}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="approach__foot">
          <p>Cada proyecto empieza con una conversación.</p>
          <a className="text-link" href="#contacto">
            Escribime
            <ArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
