'use client'

interface Props {
  open: boolean
  onClose: () => void
  onBook: () => void
  onScrollTo: (id: string) => void
}

export default function NavOverlay({ open, onClose, onBook, onScrollTo }: Props) {
  return (
    <div className={`nav-overlay${open ? ' open' : ''}`}>
      <button className="nav-close" onClick={onClose}>Close ✕</button>
      <div className="nav-overlay-inner">
        <ul className="nav-big-links">
          <li><a href="#" onClick={e => { e.preventDefault(); onClose(); onScrollTo('services-sec') }}>Services</a></li>
          <li><a href="#" onClick={e => { e.preventDefault(); onClose(); onScrollTo('about-sec') }}>About</a></li>
          <li><a href="#" onClick={e => { e.preventDefault(); onBook(); onClose() }}>Book a Repair</a></li>
        </ul>
        <div className="nav-cta-row">
          <span className="nav-cta">Ready to roll?</span>
          <button className="nav-book-btn" onClick={() => { onBook(); onClose() }}>Book Now</button>
        </div>
      </div>
    </div>
  )
}
