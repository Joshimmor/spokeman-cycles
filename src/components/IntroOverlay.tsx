'use client'
import { useEffect, useState } from 'react'
import WheelSVG from './WheelSVG'

export default function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const [slideLeft, setSlideLeft] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setSlideLeft(true)
      setTimeout(onComplete, 900)
    }, 2400)
    return () => clearTimeout(t)
  }, [onComplete])

  return (
    <div className={`intro${slideLeft ? ' slide-left' : ''}`}>
      <div className="intro-wheel-wrap">
        <WheelSVG className="intro-wheel" color="#0a1628" hubColor="#070f1e" spokeColor="#0e1f3d" />
      </div>
      <div className="intro-text">
        <span className="big">Spokesman</span>
        <span className="big">Cycles</span>
        <span className="sub">Expert bike repair &amp; service</span>
      </div>
    </div>
  )
}
