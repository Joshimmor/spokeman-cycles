'use client'

import { useState, useCallback } from 'react'
import IntroOverlay from '@/components/IntroOverlay'
import NavOverlay from '@/components/NavOverlay'
import BookingPage from '@/components/BookingPage'
import WheelSVG from '@/components/WheelSVG'

const marqueeItems = ['Tune-Up','✦','Wheel Builds','✦','Custom Builds','✦','Frame Repair','✦','Fitting','✦','Overhauls','✦']

export default function Home() {
  const [siteVisible, setSiteVisible] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)

  const handleIntroComplete = useCallback(() => setSiteVisible(true), [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <IntroOverlay onComplete={handleIntroComplete} />

      <div className={`site${siteVisible ? ' slide-in' : ''}`}>

        <NavOverlay
          open={navOpen}
          onClose={() => setNavOpen(false)}
          onBook={() => setBookingOpen(true)}
          onScrollTo={scrollTo}
        />

        <nav>
          <span className="nav-logo">Spokesman</span>
          <button
            className={`hamburger${navOpen ? ' open' : ''}`}
            onClick={() => setNavOpen(o => !o)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-left">
            <p className="eyebrow">Est. 2009 — New York City</p>
            <h1 className="hero-title">
              We fix<br />
              every<br />
              <em>ride.</em>
            </h1>
            <p className="hero-body">
              From flat fixes to full restorations, Spokesman Cycles keeps
              the city moving. Bring us the beat-up, the beloved, and the brand new.
            </p>
            <div className="ctas">
              <button className="btn-p" onClick={() => setBookingOpen(true)}>Book a Repair</button>
              <button className="btn-g" onClick={() => scrollTo('services-sec')}>Our services →</button>
            </div>
          </div>
          <div className="hero-right">
            <WheelSVG
              className="hero-wheel-bg"
              color="white"
              hubColor="#0e1f3d"
              spokeColor="rgba(255,255,255,0.6)"
            />
            <WheelSVG
              className="hero-wheel"
              color="#0e1f3d"
              hubColor="#07101f"
              spokeColor="#152847"
            />
          </div>
        </section>

        {/* MARQUEE */}
        <div className="mq" aria-hidden="true">
          <div className="mq-inner">
            {[...marqueeItems, ...marqueeItems].map((t, i) => (
              <span key={i} className={t === '✦' ? 'a' : ''}>{t}</span>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <section className="services" id="services-sec">
          <p className="sec-lbl">What we do</p>
          <h2 className="sec-title">Every type of repair, done right.</h2>
          <div className="svc-grid">
            <div className="svc-item">
              <div className="svc-num">01</div>
              <h3 className="svc-name">Tune-Up &amp; Service</h3>
              <p className="svc-desc">Full drivetrain cleaning, cable tension, brake adjustment, and safety check. Your bike rides like new.</p>
            </div>
            <div className="svc-item">
              <div className="svc-num">02</div>
              <h3 className="svc-name">Wheel Builds</h3>
              <p className="svc-desc">Hand-built wheels laced to spec. Road, gravel, or track. Every spoke tensioned by feel and tone.</p>
            </div>
            <div className="svc-item">
              <div className="svc-num">03</div>
              <h3 className="svc-name">Custom Builds</h3>
              <p className="svc-desc">Frame-up builds from any donor or new frameset. We source, fit, and deliver perfection.</p>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about" id="about-sec">
          <div className="about-text">
            <p className="sec-lbl">Our story</p>
            <h2 className="sec-title" style={{ marginBottom: 0 }}>Built by riders, for riders.</h2>
            <p>Spokesman started in a Bushwick basement in 2009. We were mechanics tired of shops that didn&apos;t listen. Today we run the same two-mechanic, no-BS operation — just with better tools and more grey hairs.</p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-num">12K+</div>
              <div className="stat-lbl">Repairs completed</div>
            </div>
            <div className="stat">
              <div className="stat-num">15yr</div>
              <div className="stat-lbl">In the game</div>
            </div>
          </div>
        </section>

        {/* BOOK CTA */}
        <section className="book-strip">
          <h2 className="book-title">Ready to roll again?</h2>
          <div className="book-r">
            <p>Drop in or book online. Most repairs are turned around same-day or next-morning.</p>
            <button className="btn-w" onClick={() => setBookingOpen(true)}>Book a Repair</button>
          </div>
        </section>

        <footer>
          <span className="f-logo">Spokesman Cycles</span>
          <span className="f-copy">© 2025 — New York City</span>
        </footer>
      </div>

      <BookingPage open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  )
}
