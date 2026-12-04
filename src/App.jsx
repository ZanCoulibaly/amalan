import { useEffect, useLayoutEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Accueil from './pages/Accueil'
import Academie from './pages/Academie'
import Langues from './pages/Langues'
import Langue from './pages/Langue'
import Missions from './pages/Missions'
import Ressources from './pages/Ressources'
import Actualites from './pages/Actualites'
import Contact from './pages/Contact'
import Article from './pages/Article'
import { LANGUES, NAV, NEWS } from './data'

const PAGES = { accueil: Accueil, academie: Academie, langues: Langues, missions: Missions, ressources: Ressources, actualites: Actualites, contact: Contact }
const SITE = 'AMALAN – Académie Malienne des Langues'

/* Routage par ancre (#accueil, #langue-bm, #clavier…) : compatible GitHub Pages sans configuration. */
function parse(hash) {
  const h = decodeURIComponent(hash.slice(1)) || 'accueil'
  if (h.startsWith('langue-')) {
    const id = h.slice(7)
    return LANGUES.some((l) => l.id === id) ? { page: 'langue', id } : { page: 'langues' }
  }
  if (h.startsWith('actualite-')) {
    const id = h.slice(10)
    return NEWS.some((n) => n.id === id) ? { page: 'article', id } : { page: 'actualites' }
  }
  if (h === 'clavier') return { page: 'ressources', anchor: 'clavier' }
  return { page: PAGES[h] ? h : 'accueil' }
}

function useHashRoute() {
  const [route, setRoute] = useState(() => parse(location.hash))
  useEffect(() => {
    const on = () => setRoute(parse(location.hash))
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return route
}

const storedLang = () => { try { return localStorage.getItem('amalan-lang') || 'fr' } catch { return 'fr' } }

export default function App() {
  const route = useHashRoute()
  const [siteLang, setSiteLang] = useState(storedLang)
  const [kbLang, setKbLang] = useState(() => (LANGUES.some((l) => l.id === siteLang) ? siteLang : LANGUES[0].id))

  const changeLang = (id) => {
    setSiteLang(id)
    if (LANGUES.some((l) => l.id === id)) setKbLang(id)
  }

  useEffect(() => {
    try { localStorage.setItem('amalan-lang', siteLang) } catch { /* stockage indisponible */ }
    document.documentElement.lang = siteLang
  }, [siteLang])

  // Titre de l'onglet et défilement à chaque navigation
  const navKey = route.page === 'langue' ? 'langues' : route.page === 'article' ? 'actualites' : route.page
  useLayoutEffect(() => {
    const lang = route.page === 'langue' && LANGUES.find((l) => l.id === route.id)
    const art = route.page === 'article' && NEWS.find((n) => n.id === route.id)
    const label = NAV.find(([id]) => id === navKey)?.[1]
    document.title = lang ? `${lang.nat} · ${SITE}` : art ? `${art.t} · ${SITE}` : navKey !== 'accueil' ? `${label} · ${SITE}` : SITE
    if (route.anchor) document.getElementById(route.anchor)?.scrollIntoView()
    else scrollTo(0, 0)
  }, [route, navKey])

  const Page = PAGES[route.page]
  const key = route.page + (route.id || '')

  return (
    <>
      <Header current={navKey} siteLang={siteLang} onLang={changeLang} />
      <main>
        <section className="page on" key={key}>
          {route.page === 'langue'
            ? <Langue id={route.id} onWrite={setKbLang} />
            : route.page === 'article' ? <Article id={route.id} />
            : <Page kbLang={kbLang} setKbLang={setKbLang} siteLang={siteLang} />}
        </section>
      </main>
      <Footer />
    </>
  )
}
