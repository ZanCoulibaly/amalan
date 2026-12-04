import { BG, FG } from '../data'

const PATHS = {
  r: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></>,
  n: <><path d="M5 4h14v16H5z" /><path d="M9 9h6M9 13h4" /></>,
  e: <><path d="M3 6c3-1.5 6-1 9 1 3-2 6-2.5 9-1v13c-3-1.5-6-1-9 1-3-2-6-2.5-9-1z" /><path d="M12 7v13" /></>,
  f: <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M2 20c1-4 4-6 6-6s5 2 6 6M12 20c1-4 2-6 4-6s5 2 6 6" /></>,
  d: <><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M8 21h8M12 17v4" /></>,
}

/* Pastille colorée avec pictogramme de mission */
export default function Icon({ k, i }) {
  return (
    <div className="ico" style={{ background: BG[i % 3] }}>
      <svg viewBox="0 0 24 24" fill="none" stroke={FG[i % 3]} strokeWidth="2" strokeLinecap="round">{PATHS[k]}</svg>
    </div>
  )
}
