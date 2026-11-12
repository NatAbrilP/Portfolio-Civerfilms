import Reveal from './Reveal'

export default function About() {
  return (
    <section id="sobre-mi" className="section about" aria-labelledby="sobre-mi-title">
      <div className="shell">
        <div className="section-head">
          <Reveal className="section-head__label">
            <span>02</span>
            Sobre mí
          </Reveal>

          <Reveal as="h2" id="sobre-mi-title" className="section-head__title" delay={80}>
            Detrás de la cámara,
            <br />
            <em>sin poses.</em>
          </Reveal>

          <Reveal delay={140} className="section-head__intro">
            <p>
              Fotógrafo y realizador audiovisual. Formado en Bellas Artes y en la
              Escuela Superior de Arte Fotográfico.
            </p>
          </Reveal>
        </div>

        <div className="about__grid">
          <Reveal className="about__media">
            <figure>
              <div className="about__portrait">
                <img
                  src="/images/Paisajes (6).webp"
                  alt="Hombre y niño caminando por una vereda mojada en tonos sepia"
                  width="678"
                  height="1028"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span>Carlos Ponteprimo</span>
                <span>Fotógrafo — Buenos Aires</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="about__copy">
            <Reveal delay={80}>
              <p className="about__lead">
                ¡Hola! Soy Carlos Ponteprimo. Mi camino en el mundo visual
                comenzó en la Escuela de Bellas Artes, donde me formé como
                realizador de cine y TV, y se consolidó en la Escuela Superior de
                Arte Fotográfico.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="about__body">
                <p>
                  A lo largo de mi carrera, he tenido el privilegio de trabajar y
                  aprender junto a destacados directores de fotografía y grandes
                  referentes de la imagen. Esa experiencia me ha otorgado una
                  sólida base técnica y una profunda sensibilidad narrativa que
                  aplico en cada proyecto.
                </p>
                <p>
                  Me apasiona explorar la versatilidad visual a través de la
                  fotografía de productos, modelos, paisajes y animales, entre
                  otros universos. Busco que cada imagen no solo sea
                  estéticamente impecable, sino que cuente una historia y
                  transmita una atmósfera única.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <p className="about__closing">
                Si querés que trabajemos juntos o tenés un proyecto en mente, me
                encantaría que conectemos.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
