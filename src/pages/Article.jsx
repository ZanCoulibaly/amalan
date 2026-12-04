import { NEWS } from '../data'

/* Page d'un article d'actualité (entretien ou texte) */
export default function Article({ id }) {
  const n = NEWS.find((x) => x.id === id)
  const autres = NEWS.filter((x) => x.id && x.id !== id).slice(0, 2)

  return (
    <article className="art">
      <header className="art-head">
        <div className="wrap art-grid">
          <div>
            <div className="crumb"><a href="#accueil">Accueil</a> / <a href="#actualites">Actualités</a> / {n.c}</div>
            <span className="kick">{n.c} · {n.d}</span>
            <h1>{n.t}</h1>
            <p className="lead">{n.p}</p>
            {n.auteur && <p className="art-by">{n.auteur} · {n.source?.nom}</p>}
          </div>
          {n.img && (
            <figure className="art-fig">
              <img src={n.img} alt={n.alt || ''} />
              {n.source && <figcaption>Photo : {n.source.nom}</figcaption>}
            </figure>
          )}
        </div>
      </header>

      <section className="band">
        <div className="wrap art-body">
          {n.corps.map(([type, txt], i) =>
            type === 'q' ? <h2 key={i} className="art-q">{txt}</h2>
              : type === 'a' ? <p key={i} className="art-a"><b>Adama Dembélé :</b> {txt}</p>
                : <p key={i}>{txt}</p>)}
          {n.auteur && <p className="art-sign">{n.auteur}</p>}
          {n.source && (
            <p className="art-src">
              Source : {n.source.nom}.{' '}
              <a href={n.source.url} target="_blank" rel="noopener noreferrer">Lire l'article original ↗</a>
            </p>
          )}
          <div className="pn">
            <a href="#actualites"><span>← Retour</span>Toutes les actualités</a>
            {autres[0] && <a href={'#actualite-' + autres[0].id} style={{ textAlign: 'end' }}><span>À lire aussi →</span>{autres[0].t}</a>}
          </div>
        </div>
      </section>
    </article>
  )
}
