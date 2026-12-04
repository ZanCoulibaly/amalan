import { LANGUES, MISSIONS, NEWS, TILE, num } from '../data'
import Icon from '../components/Icon'
import HeroScene from '../components/HeroScene'
import heroImg from '../assets/illus/hero-enfants.jpg'

export default function Accueil() {
  return (
    <>
      <div className="hero-bg">
        <HeroScene img={heroImg} pos="right center" size="auto 100%" />
        <div className="wrap">
          <span className="kick">Établissement public scientifique, technologique et culturel</span>
          <div className="hero-row">
            <h1>La maison des <span>13 langues</span> nationales du Mali</h1>
            <div>
              <p className="lead">L'Académie Malienne des Langues étudie, outille et fait rayonner chacune des langues nationales, sans distinction, de la recherche jusqu'à l'école, l'administration et le numérique.</p>
              <div className="cta">
                <a className="btn b1" href="#langues">Explorer les langues →</a>
                <a className="btn b2" href="#academie">Découvrir l'Académie</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero">
        <div className="wrap">
          <div className="mosaic" aria-label="Les 13 langues nationales">
            {LANGUES.map((l, i) => (
              <a key={l.id} className={'tile ' + TILE[i % 3]} href={'#langue-' + l.id} lang={l.id}>
                <small>{num(i)}</small>
                <span><b>{l.nat}</b><br /><i>{l.fr}</i></span>
              </a>
            ))}
            <a className="tile go" href="#langues"><b>Toutes les langues</b><i>Explorer →</i></a>
          </div>
        </div>
      </div>

      <div className="wrap" style={{ padding: '0 max(5vw,16px)' }}>
        <div className="stats">
          <div><b>13</b><span>langues nationales, officielles depuis la Constitution de 2023</span></div>
          <div><b>2012</b><span>création de l'Académie, le 13 septembre</span></div>
          <div><b>4</b><span>grandes missions : recherche, normalisation, édition, formation</span></div>
        </div>
      </div>

      <section className="band">
        <div className="wrap">
          <div className="sec-h">
            <div><span className="kick">Ce que nous faisons</span><h2>Nos missions</h2></div>
            <a className="more" href="#missions">Toutes les missions →</a>
          </div>
          <div className="cards c4">
            {MISSIONS.slice(0, 4).map((m, i) => (
              <a key={m.k} className="card" href="#missions"><Icon k={m.k} i={i} /><h3>{m.t}</h3><p>{m.s}</p></a>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div className="panel">
            <div className="dots" /><div className="dots2" />
            <h2>Écrire dans votre langue</h2>
            <p style={{ margin: '16px 0 26px' }}>ɛ, ɔ, ŋ, ɲ, ɓ, ɗ, š, ɣ… Notre clavier en ligne propose les lettres de chaque langue nationale, prêtes à copier.</p>
            <a className="btn" href="#clavier">Ouvrir le clavier →</a>
          </div>
          <div>
            <span className="kick">À la une</span>
            <h2 style={{ marginBottom: 24 }}>Actualités</h2>
            <div className="cards">
              {NEWS.slice(0, 3).map((n) => (
                <a key={n.t} className="nrow" href={n.id ? '#actualite-' + n.id : '#actualites'}>
                  <div className="cv" style={{ background: n.g }} />
                  <div><span className="meta" style={{ fontSize: 13, color: 'var(--mu)' }}>{n.c} · {n.d}</span><h3>{n.t}</h3></div>
                </a>
              ))}
            </div>
            <p className="sample" style={{ margin: '14px 0 0' }}>Hormis l'entretien, articles d'exemple à remplacer.</p>
          </div>
        </div>
      </section>
    </>
  )
}
