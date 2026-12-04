import { useEffect, useRef } from 'react'

/* Lettres des langues nationales flottant en 3D : [lettre, gauche %, haut %, profondeur px, taille px, couleur, durée s, délai s] */
const GLYPHS = [
  ['ɛ', 44, 8, 120, 84, '#FCD116', 16, 0],
  ['ŋ', 92, 8, -60, 72, '#14B53A', 19, -4],
  ['ɔ', 93, 46, 80, 96, '#CE1126', 17, -9],
  ['ɲ', 52, 82, -120, 60, '#ffffff', 21, -2],
  ['ɓ', 86, 76, 160, 64, '#FCD116', 15, -7],
  ['ɗ', 70, 6, -40, 52, '#ffffff', 18, -12],
  ['ƴ', 97, 24, -180, 46, '#ffffff', 22, -5],
  ['š', 60, 90, -220, 42, '#CE1126', 20, -10],
  ['ɣ', 41, 60, -260, 44, '#14B53A', 24, -14],
  ['ă', 75, 88, 30, 54, '#FCD116', 18, -3],
]


export default function HeroScene() {
  const ref = useRef(null)

  // La scène s'incline doucement en suivant la souris
  useEffect(() => {
    const el = ref.current
    const hero = el?.parentElement
    if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const move = (e) => {
      const r = hero.getBoundingClientRect()
      const mx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const my = ((e.clientY - r.top) / r.height - 0.5) * 2
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', mx.toFixed(3))
        el.style.setProperty('--my', my.toFixed(3))
      })
    }
    const leave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0) }
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave) }
  }, [])

  return (
    <div className="hero-3d" ref={ref} aria-hidden="true">
      <div className="hero-photo"><i /></div>
      <div className="hero-shade" />
      <div className="hero-glyphs">
        {GLYPHS.map(([c, x, y, z, size, color, d, dl]) => (
          <span key={c} style={{
            left: x + '%', top: y + '%', fontSize: size, '--c': color,
            transform: `translateZ(${z}px)`,
            opacity: z < -150 ? 0.45 : z < 0 ? 0.6 : 0.8,
            filter: z < -150 ? 'blur(2px)' : undefined,
          }}>
            <b style={{ '--d': d + 's', '--dl': dl + 's' }}>{c}</b>
          </span>
        ))}
      </div>
    </div>
  )
}
