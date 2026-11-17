import Reveal from './Reveal'

export default function Feature() {
  return (
    <section className="feature" aria-label="Imagen destacada">
      <figure className="feature__figure">
        <img
          src="/images/Paisajes (1).webp"
          alt="Edificio de piedra con jardín y árboles"
          width="2000"
          height="1424"
          loading="lazy"
          decoding="async"
        />

        <div className="shell feature__caption-wrap">
          <Reveal delay={100}>
            <figcaption className="feature__caption">
              <span className="eyebrow">Arquitectura y Naturaleza</span>
              <p className="feature__quote">
                “Busco que cada imagen no solo sea estéticamente impecable, sino
                que cuente una <em>historia</em> y transmita una atmósfera única.”
              </p>
              <span className="feature__credit">Carlos Ponteprimo</span>
            </figcaption>
          </Reveal>
        </div>
      </figure>
    </section>
  )
}
