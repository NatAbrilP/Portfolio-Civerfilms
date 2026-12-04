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
            <img
              className="hero__logo"
              src="/images/logo.jpg"
              alt="Carlos Ponteprimo — Fotografía"
              width="471"
              height="467"
              loading="eager"
              decoding="async"
            />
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
          </div>
        </div>

        <div className="hero__media">
          <figure className="hero__main">
            <img
              src="/images/Animales (5).webp"
              alt="Primer plano de un guacamayo rojo"
              width="2000"
              height="1348"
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
              src="/images/hero.jpg"
              alt="Fachada de una iglesia clásica en blanco y negro"
              width="283"
              height="425"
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
