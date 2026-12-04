import { BG, FG, LANGUES, letters } from '../data'
import HeroScene from '../components/HeroScene'

const EXPRESSIONS = ['Bonjour', 'Merci', 'Bienvenue', 'Au revoir']

/* Page détaillée d'une langue */
export default function Langue({ id, onWrite }) {
  const n = LANGUES.length
  const i = LANGUES.findIndex((l) => l.id === id)
  const l = LANGUES[i]
  const prev = LANGUES[(i + n - 1) % n]
  const next = LANGUES[(i + 1) % n]
  const ks = letters(l)

  return (
    <>
      <div className="lhero" style={{ background: BG[i % 3], color: FG[i % 3] }}>
        <HeroScene letters={[...ks, ...ks.map((c) => c.toUpperCase())]} color={FG[i % 3]} minX={55} shade={false} />
        <div className="wrap">
          <div>
            <div className="crumb"><a href="#accueil">Accueil</a> / <a href="#langues">Les 13 langues</a> / {l.nat}</div>
            <h1 lang={l.id}>{l.nat}</h1>
            <p>{l.fr}</p>
            <dl className="facts">
              <div><dt>Famille</dt><dd>{l.fam}</dd></div>
              <div><dt>Écritures</dt><dd>{l.ecr}</dd></div>
              <div><dt>Principales zones</dt><dd>{l.z}</dd></div>
              <div><dt>Lettres particulières</dt><dd>{ks.length}</dd></div>
            </dl>
          </div>
          <div className="pimg ph" style={{ background: '#ffffffcc', borderColor: '#0f0d2433', color: '#5d5a73' }} role="img" aria-label="Emplacement photo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
            <b style={{ color: '#0f0d24' }}>Photo à venir</b>
            <span>Masque ou objet culturel associé au {l.nat} ({l.fr})</span>
            <code>masque-{l.id}.jpg</code>
          </div>
        </div>
      </div>

      <section className="band">
        <div className="wrap two">
          <div className="prose">
            <h2 style={{ marginBottom: 18 }}>Présentation</h2>
            <p>{l.d}</p>
            <p className="blank">Présentation détaillée (histoire, variétés, nombre de locuteurs) à rédiger par la commission {l.nat} de l'AMALAN.</p>
            <h2 style={{ margin: '40px 0 18px' }}>Lettres particulières</h2>
            <p style={{ color: 'var(--mu)' }}>En plus des lettres latines courantes, l'alphabet utilise notamment :</p>
            <div className="abc">{ks.map((c) => <span key={c} className="x">{c}</span>)}</div>
            <div style={{ marginTop: 22 }}>
              <a className="btn b1" href="#clavier" onClick={() => onWrite(l.id)}>Écrire en {l.nat} →</a>
            </div>
          </div>
          <div>
            <h2 style={{ marginBottom: 18 }}>Expressions usuelles</h2>
            <table className="tbl">
              <thead><tr><th>Français</th><th>{l.nat}</th></tr></thead>
              <tbody>{EXPRESSIONS.map((w) => <tr key={w}><td>{w}</td><td className="blank">À compléter</td></tr>)}</tbody>
            </table>
            <h2 style={{ margin: '40px 0 18px' }}>Ressources</h2>
            <div className="cards">
              <div className="card"><h3>Alphabet et orthographe</h3><p>Bientôt disponible</p></div>
              <div className="card"><h3>Lexique {l.nat} – français</h3><p>Bientôt disponible</p></div>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="pn">
            <a href={'#langue-' + prev.id}><span>← Langue précédente</span>{prev.nat}</a>
            <a href={'#langue-' + next.id} style={{ textAlign: 'end' }}><span>Langue suivante →</span>{next.nat}</a>
          </div>
        </div>
      </section>
    </>
  )
}
