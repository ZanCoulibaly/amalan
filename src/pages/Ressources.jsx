import { useEffect, useRef, useState } from 'react'
import PageHead from '../components/PageHead'
import { LANGUES, letters } from '../data'
import img from '../assets/illus/exposition-livres.jpg'

const CATALOGUE = [
  ['Alphabets officiels', "Les lettres et règles d'écriture de chacune des treize langues."],
  ['Dictionnaires et lexiques', 'Lexiques bilingues langue nationale – français, par domaine.'],
  ['Terminologies', "Vocabulaire de l'administration, de la santé, de la justice et du numérique."],
  ['Manuels scolaires', "Supports pour l'enseignement en langues nationales."],
  ['Polices et claviers', 'Polices de caractères et dispositions de clavier pour ordinateur et téléphone.'],
  ["Revue de l'Académie", 'Articles de recherche sur les langues du Mali.'],
]

const load = () => { try { return localStorage.getItem('amalan-kb') || '' } catch { return '' } }

export default function Ressources({ kbLang, setKbLang }) {
  const [text, setText] = useState(load)
  const [msg, setMsg] = useState('')
  const ta = useRef(null)

  useEffect(() => { try { localStorage.setItem('amalan-kb', text) } catch { /* stockage indisponible */ } }, [text])

  const l = LANGUES.find((x) => x.id === kbLang) || LANGUES[0]
  const lo = letters(l)
  const keys = [...lo, ...lo.map((c) => c.toUpperCase()).filter((c, i) => c !== lo[i])]

  const insert = (c) => {
    const el = ta.current
    const s = el.selectionStart ?? text.length
    const e = el.selectionEnd ?? s
    setText(text.slice(0, s) + c + text.slice(e))
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + c.length, s + c.length) })
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setMsg('Texte copié.') }
    catch { ta.current.select(); setMsg('Texte sélectionné : Ctrl+C pour copier.') }
  }

  return (
    <>
      <PageHead title="Ressources" lead="Outils, alphabets et publications pour lire, écrire et enseigner les langues nationales."
        img={img} alt="Exposition de livres en langues nationales lors de la Journée internationale de la langue maternelle" pos="center 45%" />
      <section className="band">
        <div className="wrap kb" id="clavier">
          <div>
            <span className="kick">Outil en ligne</span>
            <h2 style={{ marginBottom: 16 }}>Clavier des langues nationales</h2>
            <p className="lead">Choisissez une langue, touchez ses lettres pour les insérer, puis copiez votre texte dans un courriel, un document ou un message.</p>
          </div>
          <div className="kbox">
            <label htmlFor="ksel">Langue</label>
            <select id="ksel" value={l.id} onChange={(e) => setKbLang(e.target.value)}>
              {LANGUES.map((x) => <option key={x.id} value={x.id}>{x.nat} ({x.fr})</option>)}
            </select>
            <label htmlFor="ktext">Votre texte</label>
            <textarea id="ktext" ref={ta} spellCheck="false" placeholder="Tapez ici…" lang={l.id}
              value={text} onChange={(e) => setText(e.target.value)} />
            <div className="keys" aria-label="Lettres de la langue">
              {keys.map((c) => <button key={c} type="button" onClick={() => insert(c)}>{c}</button>)}
            </div>
            <div className="krow">
              <button className="btn b1" type="button" onClick={copy}>Copier</button>
              <button className="btn b2" type="button" onClick={() => { setText(''); setMsg('') }}>Effacer</button>
              <span id="kmsg" role="status">{msg}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="band" style={{ background: 'var(--sf)' }}>
        <div className="wrap">
          <div className="sec-h"><div><span className="kick">Catalogue</span><h2>Publications et outils</h2></div></div>
          <div className="cards c3 rlist">
            {CATALOGUE.map(([t, p]) => (
              <div key={t} className="card"><h3>{t}</h3><p>{p}</p><span className="tag">Bientôt disponible</span></div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
