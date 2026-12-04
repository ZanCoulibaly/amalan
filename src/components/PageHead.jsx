/* En-tête de page avec photo de fond et fil d'Ariane */
export default function PageHead({ title, crumb, lead, img, alt, pos = 'center' }) {
  return (
    <div className="phead">
      <div className="wrap">
        <div>
          <div className="crumb"><a href="#accueil">Accueil</a> / {crumb ?? title}</div>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
        <img className="pimg" src={img} alt={alt} style={{ objectPosition: pos }} />
      </div>
    </div>
  )
}
