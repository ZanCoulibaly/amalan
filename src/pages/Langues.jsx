import { useState } from 'react'
import PageHead from '../components/PageHead'
import { BG, FG, LANGUES, letters, num } from '../data'
import img from '../assets/illus/enfants-livre-dogon.jpg'

const FAMS = ['Toutes', ...new Set(LANGUES.map((l) => l.fam))]

export default function Langues() {
  const [q, setQ] = useState('')
  const [fam, setFam] = useState('Toutes')
  const s = q.trim().toLowerCase()
  const list = LANGUES.map((l, i) => ({ l, i })).filter(({ l }) =>
    (fam === 'Toutes' || l.fam === fam) && (!s || `${l.nat} ${l.fr} ${l.z} ${l.fam}`.toLowerCase().includes(s)))

  return (
    <>
      <PageHead title="Les 13 langues nationales" crumb="Les 13 langues"
        lead="Classées par ordre alphabétique, chacune avec sa propre page : famille, régions, alphabet et ressources."
        img={img} alt="Deux enfants lisent ensemble un livre au pays dogon" pos="center 8%" />
      <section className="band">
        <div className="wrap">
          <div className="tools">
            <input className="search" type="search" placeholder="Rechercher une langue ou une région" aria-label="Rechercher"
              value={q} onChange={(e) => setQ(e.target.value)} />
            {FAMS.map((f) => (
              <button key={f} className="chip" aria-pressed={f === fam} onClick={() => setFam(f)}>{f}</button>
            ))}
          </div>
          <div className="cards c3">
            {list.map(({ l, i }) => (
              <a key={l.id} className="card lc" href={'#langue-' + l.id} lang={l.id}>
                <div className="top">
                  <span className="sw" style={{ background: BG[i % 3], color: FG[i % 3] }}>{num(i)}</span>
                  <span className="fam">{l.fam}</span>
                </div>
                <h3>{l.nat}</h3>
                <span className="fr">{l.fr}</span>
                <span style={{ fontSize: 14, color: 'var(--mu)' }}>{l.z}</span>
                <span className="letters">{letters(l).map((c) => <i key={c}>{c}</i>)}</span>
              </a>
            ))}
          </div>
          {list.length === 0 && <p className="empty" style={{ display: 'block' }}>Aucune langue ne correspond.</p>}
          <p className="sample" style={{ margin: '28px 0 0' }}>Familles, régions et lettres données à titre indicatif, à valider par les commissions linguistiques de l'AMALAN.</p>
        </div>
      </section>
    </>
  )
}
