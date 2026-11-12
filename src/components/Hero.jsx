import { ArrowDown } from './Icons'

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="hero__rule" aria-hidden="true" />
            Fotografía &amp; dirección de imagen
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__name">Carlos</span>
            <span className="hero__sub">
              <em>Ponteprimo</em>
            </span>
          </h1>

          <p className="hero__intro">
            Fotografía de productos, modelos, arquitectura, paisajes y animales.
            Una mirada técnica y narrativa para marcas, editoriales y proyectos
            personales.
          </p>

          <div className="hero__actions">
            <a className="text-link" href="#trabajo">
              Ver trabajo seleccionado
              <ArrowDown />
            </a>
          </div>

          <div className="hero__meta">
            <span>Selección 2019—2026</span>
            <span>Lanús, Buenos Aires</span>
          </div>
        </div>

        <div className="hero__media">
          <figure className="hero__main">
            <img
              src="/images/Animales (5).webp"
              alt="Primer plano de un guacamayo rojo"
              width="4708"
              height="3172"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <span>01</span>
              Naturaleza — Buenos Aires, 2024
            </figcaption>
          </figure>

          <figure className="hero__detail">
            <img
              src="/images/Paisajes y editadas (17).webp"
              alt="Columnas clásicas de un edificio contra el cielo azul"
              width="398"
              height="600"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <span className="hero__vertical" aria-hidden="true">
            Fotografía de autor — Buenos Aires
          </span>
        </div>
      </div>
    </section>
  )
}
