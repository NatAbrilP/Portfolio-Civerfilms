import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { WORK_FILTERS } from '../data'
import { GALLERY, MIX_GALLERY, MIX_INITIAL, MIX_STEP } from '../gallery'
import Reveal from './Reveal'
import { ArrowDown, ArrowUpRight } from './Icons'

const normalizeCategory = (value) =>
  value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es')

const GalleryItem = memo(function GalleryItem({ item, index, onSelect }) {
  return (
    <Reveal
      className={`work__item${item.wide ? ' work__item--wide' : ''}`}
      delay={Math.min(index * 45, 240)}
      data-category={item.category}
    >
      <figure className="work__figure">
        <button
          type="button"
          className="work__open work__frame"
          style={{ aspectRatio: item.ratio }}
          onClick={() => onSelect(item)}
          aria-label={`Ver ${item.title} en grande`}
          aria-haspopup="dialog"
        >
          <img
            src={item.image}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
          />
          <span className="work__hover" aria-hidden="true">
            Ver
            <ArrowUpRight />
          </span>
        </button>

        <figcaption className="work__caption">
          <span className="work__num">{String(index + 1).padStart(2, '0')}</span>
          <span className="work__title">{item.title}</span>
          <span className="work__meta">{item.category}</span>
          <ArrowUpRight className="work__arrow" />
        </figcaption>
      </figure>
    </Reveal>
  )
})

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('Mix')
  const [visibleMixCount, setVisibleMixCount] = useState(MIX_INITIAL)
  const [selected, setSelected] = useState(null)
  const dialogRef = useRef(null)

  const filterKey = normalizeCategory(activeFilter)
  const isMix = filterKey === 'mix'

  const filteredWork = useMemo(() => {
    if (isMix) return MIX_GALLERY.slice(0, visibleMixCount)

    return GALLERY.filter(
      (item) => normalizeCategory(item.category) === filterKey,
    )
  }, [filterKey, isMix, visibleMixCount])

  const selectItem = useCallback((item) => setSelected(item), [])
  const closeLightbox = useCallback(() => setSelected(null), [])

  const selectFilter = useCallback((filter) => {
    setActiveFilter(filter)
    setVisibleMixCount(MIX_INITIAL)
    setSelected(null)
  }, [])

  const showMore = useCallback(() => {
    setVisibleMixCount((count) =>
      Math.min(count + MIX_STEP, MIX_GALLERY.length),
    )
  }, [])

  const remainingCount = MIX_GALLERY.length - visibleMixCount
  const nextStep = Math.min(MIX_STEP, remainingCount)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selected && !dialog.open) dialog.showModal()
    if (!selected && dialog.open) dialog.close()
  }, [selected])

  useEffect(() => {
    if (!selected) return undefined
    document.body.classList.add('lightbox-open')
    return () => document.body.classList.remove('lightbox-open')
  }, [selected])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const handleClose = () => setSelected(null)
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [])

  const handleDialogClick = (event) => {
    if (event.target === event.currentTarget) closeLightbox()
  }

  return (
    <section id="trabajo" className="section work" aria-labelledby="trabajo-title">
      <div className="shell">
        <div className="section-head">
          <Reveal className="section-head__label">
            <span>01</span>
            Trabajo seleccionado
          </Reveal>

          <Reveal as="h2" id="trabajo-title" className="section-head__title" delay={80}>
            Historias
            <br />
            <em>recientes.</em>
          </Reveal>

          <Reveal delay={140} className="section-head__intro">
            <p>
              Books, arquitectura, paisajes, mascotas, naturaleza, publicidad y
              arte editado. Una selección con mirada editorial y luz natural.
            </p>
          </Reveal>
        </div>

        <Reveal className="work__filters" delay={180}>
          <div role="group" aria-label="Filtrar trabajos">
            {WORK_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`work__filter ${activeFilter === filter ? 'is-active' : ''}`}
                onClick={() => selectFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {isMix
              ? `Mostrando ${filteredWork.length} de ${MIX_GALLERY.length} proyectos en Mix`
              : `${filteredWork.length} proyectos en ${activeFilter}`}
          </p>
        </Reveal>

        <div key={filterKey} id="work-grid" className="work__grid">
          {filteredWork.map((item, index) => (
            <GalleryItem
              key={item.id}
              item={item}
              index={index}
              onSelect={selectItem}
            />
          ))}
        </div>

        {isMix && !showAllMix && remainingCount > 0 && (
          <Reveal className="work__more" delay={120}>
            <button
              type="button"
              className="work__more-button"
              onClick={showRemainingWork}
              aria-controls="work-grid"
            >
              <span>Ver más</span>
              <span className="work__more-count">{remainingCount} fotos</span>
              <ArrowDown />
            </button>
          </Reveal>
        )}

        <Reveal className="work__foot">
          <p>Para ver el archivo completo o pedir el PDF, escribime.</p>
          <a className="text-link" href="#contacto">
            Pedir portfolio
            <ArrowUpRight />
          </a>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        style={selected ? { '--lightbox-ratio': selected.width / selected.height } : undefined}
        aria-label={selected ? `Vista grande: ${selected.title}` : 'Vista grande'}
        onClick={handleDialogClick}
      >
        {selected && (
          <figure className="lightbox__figure">
            <div className="lightbox__image">
              <img
                src={selected.image}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="lightbox__caption">
              <span>{selected.title}</span>
              <span>{selected.category}</span>
            </figcaption>
            <button
              type="button"
              className="lightbox__close"
              onClick={closeLightbox}
              aria-label="Cerrar imagen"
            >
              Cerrar
            </button>
          </figure>
        )}
      </dialog>
    </section>
  )
}
