import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import { LANGUES, NAV } from '../data'
import ThemeToggle from './ThemeToggle'

const OPTIONS = [{ id: 'fr', nat: 'Français', fr: 'langue de travail' }, ...LANGUES]

export default function Header({ current, siteLang, onLang }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const selRef = useRef(null)

  // Ferme le menu mobile à chaque changement de page
  useEffect(() => setMenuOpen(false), [current])

  // Ferme le sélecteur de langue au clic extérieur ou avec Échap
  useEffect(() => {
    const click = (e) => { if (!selRef.current?.contains(e.target)) setLangOpen(false) }
    const key = (e) => { if (e.key === 'Escape') setLangOpen(false) }
    document.addEventListener('click', click)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key) }
  }, [])

  const curLang = LANGUES.find((l) => l.id === siteLang)

  return (
    <>
      <div className={'note' + (curLang ? ' on' : '')} role="status">
        {curLang && `La version du site en ${curLang.nat} est en cours de préparation par l'AMALAN. Les textes non encore traduits s'affichent en français.`}
      </div>
      <header className="top">
        <div className="hdr">
          <a className="brand" href="#accueil">
            <img src={logo} alt="" />
            <span><b>AMALAN</b><small>Académie Malienne des Langues</small></span>
          </a>
          <nav className={'menu' + (menuOpen ? ' open' : '')} aria-label="Navigation principale">
            {NAV.map(([id, label]) => (
              <a key={id} href={'#' + id} className={current === id ? 'cur' : undefined}>{label}</a>
            ))}
          </nav>
          <div className="lsel" ref={selRef}>
            <button className="open" aria-expanded={langOpen} aria-controls="lpanel" onClick={() => setLangOpen((o) => !o)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></svg>
              <span className="lbl">{curLang ? curLang.nat : 'Français'}</span>
            </button>
            <div className={'lpanel' + (langOpen ? ' on' : '')} id="lpanel" role="group" aria-label="Langue du site">
              <p>Choisissez la langue du site</p>
              {OPTIONS.map((o) => (
                <button key={o.id} type="button" lang={o.id} aria-pressed={o.id === siteLang}
                  onClick={() => { onLang(o.id); setLangOpen(false) }}>
                  {o.nat}<span>{o.fr}</span>
                </button>
              ))}
            </div>
          </div>
          <ThemeToggle />
          <button className="burger" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>☰</button>
        </div>
      </header>
    </>
  )
}
