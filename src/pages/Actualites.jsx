import { useState } from 'react'
import PageHead from '../components/PageHead'
import { NEWS } from '../data'
import img from '../assets/illus/exposition-livres.jpg'

const CATS = ['Tout', ...new Set(NEWS.map((n) => n.c))]

export default function Actualites() {
  const [cat, setCat] = useState('Tout')
  return (
    <>
      <PageHead title="Actualités" lead="Événements, publications et travaux de l'Académie."
        img={img} alt="Exposition de livres en langues nationales lors de la Journée internationale de la langue maternelle" pos="center 60%" />
      <section className="band">
        <div className="wrap">
          <div className="tools">
            {CATS.map((c) => <button key={c} className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <p className="sample" style={{ margin: '0 0 24px' }}>Hormis l'entretien publié par Mali Tribune, les articles sont des exemples, à remplacer par les publications de l'Académie.</p>
          <div className="cards c3">
            {NEWS.filter((n) => cat === 'Tout' || n.c === cat).map((n) => (
              n.id ? (
                <a key={n.t} className="card nw" href={'#actualite-' + n.id}>
                  <div className="cv" style={{ background: n.g }} />
                  <div className="tx"><span className="meta">{n.c} · {n.d}</span><h3>{n.t}</h3><p>{n.p}</p><span className="more">Lire l'entretien →</span></div>
                </a>
              ) : (
                <article key={n.t} className="card nw">
                  <div className="cv" style={{ background: n.g }} />
                  <div className="tx"><span className="meta">{n.c} · {n.d}</span><h3>{n.t}</h3><p>{n.p}</p></div>
                </article>
              )
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
