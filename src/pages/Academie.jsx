import PageHead from '../components/PageHead'
import siege from '../assets/illus/siege-amalan.jpg'
import expo from '../assets/illus/exposition-livres.jpg'

const VALEURS = [
  { bg: 'var(--vi)', st: '#fff', svg: <path d="M4 12h16M12 4v16" />, t: 'Égalité des langues', p: "Aucune langue n'est privilégiée : chacune a sa page, ses travaux et ses ressources." },
  { bg: 'var(--cy)', st: '#0f0d24', svg: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></>, t: 'Rigueur scientifique', p: "Des travaux fondés sur l'enquête de terrain et la description linguistique." },
  { bg: 'var(--pk)', st: '#fff', svg: <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />, t: 'Service aux citoyens', p: 'Rendre les langues utiles au quotidien : école, santé, justice, médias, numérique.' },
]

export default function Academie() {
  return (
    <>
      <PageHead title="L'Académie" lead="Une institution publique au service de toutes les langues nationales du Mali."
        img={siege} alt="Le siège de l'Académie Malienne des Langues à Bamako" pos="center 8%" />
      <section className="band">
        <div className="wrap two">
          <div className="prose">
            <h2 style={{ marginBottom: 22 }}>Qui sommes-nous ?</h2>
            <p>Créée le 13 septembre 2012, l'Académie Malienne des Langues (AMALAN) est un établissement public à caractère scientifique, technologique et culturel. Elle est chargée de la recherche, de la promotion et de la valorisation des langues nationales du Mali.</p>
            <p>Son principe fondateur est l'égalité : les treize langues nationales reçoivent la même attention, qu'elles soient parlées par des millions de personnes ou par quelques communautés.</p>
            <p>L'Académie réunit linguistes, enseignants, traducteurs et chercheurs autour de travaux concrets : alphabets et orthographes, dictionnaires, terminologies, manuels scolaires et outils numériques.</p>
          </div>
          <div>
            <figure className="photo" style={{ marginBottom: 40 }}>
              <img src={expo} alt="Exposition de livres en langues nationales lors de la Journée internationale de la langue maternelle" style={{ aspectRatio: '4/3' }} />
              <figcaption>Exposition de livres en langues nationales, Journée internationale de la langue maternelle.</figcaption>
            </figure>
            <h2 style={{ marginBottom: 26 }}>Repères</h2>
            <ol className="tl">
              <li><b>2012</b><span>Création de l'AMALAN, le 13 septembre.</span></li>
              <li><b>2023</b><span>La Constitution fait des langues nationales les langues officielles du Mali ; le français devient langue de travail.</span></li>
              <li><b>Aujourd'hui</b><span>Treize langues nationales accompagnées par l'Académie.</span></li>
            </ol>
          </div>
        </div>
      </section>
      <section className="band" style={{ background: 'var(--sf)' }}>
        <div className="wrap">
          <div className="sec-h"><div><span className="kick">Nos valeurs</span><h2>Ce qui nous guide</h2></div></div>
          <div className="cards c3">
            {VALEURS.map((v) => (
              <div key={v.t} className="card">
                <div className="ico" style={{ background: v.bg }}><svg viewBox="0 0 24 24" fill="none" stroke={v.st} strokeWidth="2">{v.svg}</svg></div>
                <h3>{v.t}</h3><p>{v.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
