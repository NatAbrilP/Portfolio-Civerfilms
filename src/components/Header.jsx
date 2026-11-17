import { useEffect, useState } from 'react'
import { NAV, CONTACT } from '../data'
import { ArrowUpRight } from './Icons'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setScrolled(window.scrollY > 24)
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell site-header__inner">
          <a className="brand" href="#top" aria-label="Carlos Ponteprimo, ir al inicio">
            <span className="brand__name">Carlos</span>
            <span className="brand__dot" aria-hidden="true" />
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__meta">
            <span className="site-header__location">{CONTACT.locationShort}</span>
            <a className="site-header__contact" href="#contacto">
              Hablemos
              <ArrowUpRight />
            </a>
          </div>

          <button
            type="button"
            className={`menu-toggle ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle__line" />
            <span className="menu-toggle__line" />
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </header>

      <div
        id="menu-movil"
        className={`menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="menu__nav" aria-label="Menú móvil">
          {NAV.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ '--i': index }}
            >
              <span className="menu__index">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="menu__foot">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            {CONTACT.phone}
          </a>
          <span>{CONTACT.location}</span>
        </div>
      </div>
    </>
  )
}
