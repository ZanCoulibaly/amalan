import { useState } from 'react'
import PageHead from '../components/PageHead'
import { LANGUES } from '../data'
import img from '../assets/illus/siege-amalan.jpg'

const OBJETS = ['Question sur une langue', 'Traduction ou terminologie', 'Publications', 'Partenariat', 'Autre']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact({ siteLang }) {
  const [f, setF] = useState({ nom: '', email: '', langue: siteLang, objet: OBJETS[0], message: '' })
  const [status, setStatus] = useState(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // Formulaire de démonstration : aucun envoi réel.
  const submit = (e) => {
    e.preventDefault()
    if (!f.nom.trim() || !EMAIL_RE.test(f.email) || !f.message.trim()) {
      setStatus({ err: true, t: "Merci d'indiquer votre nom, un courriel valide et votre message." })
      return
    }
    setStatus({ err: false, t: "Formulaire prêt : il sera relié à la messagerie de l'Académie à la mise en ligne. Aucun message n'a été envoyé." })
  }

  return (
    <>
      <PageHead title="Contact" lead="Écrivez-nous dans la langue nationale de votre choix ou en français."
        img={img} alt="Entrée du siège de l'Académie Malienne des Langues à Bamako" pos="center 8%" />
      <section className="band">
        <div className="wrap ct">
          <dl>
            <dt>Adresse</dt><dd>Bamako, Mali · BP E 2187</dd>
            <dt>Téléphone</dt><dd>(+223) 20 22 15 74</dd>
            <dt>Fax</dt><dd>(+223) 20 23 53 53</dd>
            <dt>Courriel</dt><dd style={{ overflowWrap: 'anywhere' }}>acadmaliennedeslangues@yahoo.fr</dd>
            <dt>Horaires</dt><dd className="blank">À compléter</dd>
          </dl>
          <form className="fm" noValidate onSubmit={submit}>
            <div><label htmlFor="fn">Nom</label><input id="fn" autoComplete="name" value={f.nom} onChange={set('nom')} /></div>
            <div><label htmlFor="fe">Courriel</label><input id="fe" type="email" autoComplete="email" value={f.email} onChange={set('email')} /></div>
            <div>
              <label htmlFor="fl">Langue du message</label>
              <select id="fl" value={f.langue} onChange={set('langue')}>
                <option value="fr">Français</option>
                {LANGUES.map((l) => <option key={l.id} value={l.id}>{l.nat} ({l.fr})</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="fs">Objet</label>
              <select id="fs" value={f.objet} onChange={set('objet')}>{OBJETS.map((o) => <option key={o}>{o}</option>)}</select>
            </div>
            <div className="full"><label htmlFor="fm">Message</label><textarea id="fm" value={f.message} onChange={set('message')} /></div>
            <div className="full"><button className="btn b1" type="submit">Envoyer le message</button></div>
            <p id="fmsg" className="full" role="status" style={status?.err ? { color: 'var(--pk)' } : undefined}>{status?.t}</p>
          </form>
        </div>
      </section>
    </>
  )
}
