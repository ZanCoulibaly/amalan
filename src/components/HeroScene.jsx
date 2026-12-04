import { useEffect, useRef } from 'react'

/* Emplacements des lettres flottantes : [gauche %, haut %, profondeur px, taille px, durée s, délai s] */
const SLOTS = [
  [44, 8, 120, 84, 16, 0],
  [92, 8, -60, 72, 19, -4],
  [93, 46, 80, 96, 17, -9],
  [52, 82, -120, 60, 21, -2],
  [86, 76, 160, 64, 15, -7],
  [70, 6, -40, 52, 18, -12],
  [97, 24, -180, 46, 22, -5],
  [60, 90, -220, 42, 20, -10],
  [41, 60, -260, 44, 24, -14],
  [75, 88, 30, 54, 18, -3],
]
const LETTERS = ['ɛ', 'ŋ', 'ɔ', 'ɲ', 'ɓ', 'ɗ', 'ƴ', 'š', 'ɣ', 'ă']
const COLORS = ['#FCD116', '#14B53A', '#CE1126', '#ffffff', '#FCD116', '#ffffff', '#ffffff', '#CE1126', '#14B53A', '#FCD116']

/**
 * Scène 3D de fond : photo qui dérive et s'incline avec la souris, lettres qui flottent en profondeur.
 * img / pos / size : photo de fond (facultative) ; letters : lettres à faire flotter ;
 * color : couleur unique des lettres (sinon couleurs du drapeau) ; minX : n'utilise que les emplacements à droite de minX %.
 */
export default function HeroScene({ img, pos = 'center', size = 'cover', letters = LETTERS, color, minX = 0, shade = true, label }) {
  const ref = useRef(null)

  // La scène s'incline doucement en suivant la souris
  useEffect(() => {
    const el = ref.current
    const host = el?.parentElement
    if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const move = (e) => {
      const r = host.getBoundingClientRect()
      const mx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const my = ((e.clientY - r.top) / r.height - 0.5) * 2
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', mx.toFixed(3))
        el.style.setProperty('--my', my.toFixed(3))
      })
    }
    const leave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0) }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave) }
  }, [])

  const slots = SLOTS.filter(([x]) => x >= minX)
  const glyphs = slots.map((s, i) => [letters[i % letters.length], color || COLORS[i % COLORS.length], ...s])

  return (
    <div className="hero-3d" ref={ref} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      style={img ? { '--img': `url(${img})`, '--pos': pos, '--size': size } : undefined}>
      {img && <div className="hero-photo"><i /></div>}
      {shade && <div className="hero-shade" />}
      <div className="hero-glyphs">
        {glyphs.map(([c, col, x, y, z, fs, d, dl], i) => (
          <span key={i} style={{
            left: x + '%', top: y + '%', fontSize: fs, '--c': col,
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
