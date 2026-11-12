import { NAV } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <a className="footer__brand" href="#top" aria-label="Carlos Ponteprimo, volver al inicio">
          Carlos Ponteprimo
        </a>

        <nav className="footer__nav" aria-label="Navegación del pie">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <p className="footer__meta">© 2026 — Carlos Ponteprimo</p>

        <a className="footer__top" href="#top">
          Volver arriba
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
