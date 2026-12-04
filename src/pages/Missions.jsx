import PageHead from '../components/PageHead'
import Icon from '../components/Icon'
import { MISSIONS } from '../data'
import img from '../assets/illus/enseignant-bambara.jpg'

export default function Missions() {
  return (
    <>
      <PageHead title="Nos missions" crumb="Missions" lead="De la recherche fondamentale aux outils du quotidien, pour les treize langues."
        img={img} alt="Un enseignant donne un cours de bambara dans une salle de classe" pos="center 35%" />
      <section className="band" style={{ paddingTop: 20 }}>
        <div className="wrap">
          {MISSIONS.map((m, i) => (
            <div key={m.k} className="mrow">
              <Icon k={m.k} i={i} />
              <div><h3>{m.t}</h3><p>{m.s}</p></div>
              <ul>{m.l.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
