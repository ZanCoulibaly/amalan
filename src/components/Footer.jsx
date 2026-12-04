import logo from '../assets/logo.png'
import { LANGUES, NAV } from '../data'

export default function Footer() {
  return (
    <footer>
      <div className="ft">
        <div>
          <img src={logo} alt="AMALAN" />
          <p>Académie Malienne des Langues<br />Établissement public à caractère scientifique, technologique et culturel · Bamako, Mali</p>
        </div>
        <div>
          <h4>Le site</h4>
          {NAV.slice(1).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </div>
        <div>
          <h4>Les langues nationales</h4>
          <div className="fl">
            {LANGUES.map((l) => <a key={l.id} href={'#langue-' + l.id}>{l.nat}</a>)}
          </div>
        </div>
      </div>
      <div className="fbar">
        <span>© Académie Malienne des Langues (AMALAN)</span>
        <span className="strip"><i style={{ background: '#14B53A' }} /><i style={{ background: '#FCD116' }} /><i style={{ background: '#CE1126' }} /></span>
      </div>
    </footer>
  )
}
