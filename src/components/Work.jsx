import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { WORK_FILTERS } from '../data'
import { GALLERY, MIX_GALLERY, MIX_INITIAL_DESKTOP, MIX_INITIAL_MOBILE, MIX_STEP } from '../gallery'
import Reveal from './Reveal'
import { ArrowDown, ArrowUpRight } from './Icons'

const MOBILE_QUERY = '(max-width: 767px)'
const PRIORITY_COUNT = 3

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === 'undefined'
      ? false
      : window.matchMedia(MOBILE_QUERY).matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY)
    const handleChange = (event) => setIsMobile(event.matches)

    setIsMobile(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return isMobile
}

const normalizeCategory = (value) =>
  value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es')

const GalleryItem = memo(function GalleryItem({ item, index, onSelect, priority }) {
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
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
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
  const isMobile = useIsMobile()
  const initialCount = isMobile ? MIX_INITIAL_MOBILE : MIX_INITIAL_DESKTOP
  const [activeFilter, setActiveFilter] = useState('Mix')
  const [visibleCount, setVisibleCount] = useState(initialCount)
  const [selected, setSelected] = useState(null)
  const dialogRef = useRef(null)

  const filterKey = normalizeCategory(activeFilter)
  const isMix = filterKey === 'mix'

  const currentWork = useMemo(() => {
    if (isMix) return MIX_GALLERY

    return GALLERY.filter(
      (item) => normalizeCategory(item.category) === filterKey,
    )
  }, [filterKey, isMix])

  const filteredWork = useMemo(
    () => currentWork.slice(0, visibleCount),
    [currentWork, visibleCount],
  )

  const selectItem = useCallback((item) => setSelected(item), [])
  const closeLightbox = useCallback(() => setSelected(null), [])

  const selectFilter = useCallback((filter) => {
    setActiveFilter(filter)
    setVisibleCount(initialCount)
    setSelected(null)
  }, [initialCount])

  const showMore = useCallback(() => {
    setVisibleCount((count) =>
      Math.min(count + MIX_STEP, currentWork.length),
    )
  }, [currentWork.length])

  const remainingCount = Math.max(currentWork.length - visibleCount, 0)
  const nextBatchCount = Math.min(MIX_STEP, remainingCount)

  useEffect(() => {
    setVisibleCount(initialCount)
  }, [initialCount])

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
            {`Mostrando ${filteredWork.length} de ${currentWork.length} proyectos en ${activeFilter}`}
          </p>
        </Reveal>

        <div key={filterKey} id="work-grid" className="work__grid">
          {filteredWork.map((item, index) => (
            <GalleryItem
              key={item.id}
              item={item}
              index={index}
              onSelect={selectItem}
              priority={index < PRIORITY_COUNT}
            />
          ))}
        </div>

        {remainingCount > 0 && (
          <Reveal className="work__more" delay={120}>
            <button
              type="button"
              className="work__more-button"
              onClick={showMore}
              aria-controls="work-grid"
            >
              <span>+{nextBatchCount} más</span>
              <span className="work__more-count">{remainingCount} por mostrar</span>
              <ArrowDown />
            </button>
          </Reveal>
        )}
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
                fetchPriority="high"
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
