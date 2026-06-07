'use client'

interface WheelSVGProps {
  className?: string
  color?: string
  hubColor?: string
  spokeColor?: string
}

export default function WheelSVG({
  className = '',
  color = '#0e1f3d',
  hubColor = '#152847',
  spokeColor = '#1a3356',
}: WheelSVGProps) {
  const cx = 200
  const cy = 200
  const outerR = 190
  const tireR = 178
  const rimR = 158
  const innerRimR = 148
  const hubR = 22
  const hubInnerR = 10
  const numSpokes = 24

  const spokes = Array.from({ length: numSpokes }, (_, i) => {
    const angle = (i * 360) / numSpokes
    const rad = (angle * Math.PI) / 180
    const x1 = cx + Math.cos(rad) * (hubR + 2)
    const y1 = cy + Math.sin(rad) * (hubR + 2)
    const x2 = cx + Math.cos(rad) * (innerRimR - 2)
    const y2 = cy + Math.sin(rad) * (innerRimR - 2)
    return { x1, y1, x2, y2, key: i }
  })

  const valveAngle = 90
  const valveRad = (valveAngle * Math.PI) / 180
  const vx1 = cx + Math.cos(valveRad) * tireR
  const vy1 = cy + Math.sin(valveRad) * tireR
  const vx2 = cx + Math.cos(valveRad) * (outerR + 6)
  const vy2 = cy + Math.sin(valveRad) * (outerR + 6)

  return (
    <svg
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer tire */}
      <circle cx={cx} cy={cy} r={outerR} fill={color} />

      {/* Tire tread texture */}
      {Array.from({ length: 40 }, (_, i) => {
        const angle = (i * 360) / 40
        const rad = (angle * Math.PI) / 180
        const tx = cx + Math.cos(rad) * (outerR - 4)
        const ty = cy + Math.sin(rad) * (outerR - 4)
        const tx2 = cx + Math.cos(rad) * (tireR + 2)
        const ty2 = cy + Math.sin(rad) * (tireR + 2)
        return (
          <line
            key={i}
            x1={tx}
            y1={ty}
            x2={tx2}
            y2={ty2}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="3"
          />
        )
      })}

      {/* Tire inner edge */}
      <circle cx={cx} cy={cy} r={tireR} fill={hubColor} />

      {/* Rim outer */}
      <circle cx={cx} cy={cy} r={rimR} fill={color} />

      {/* Rim channel highlight */}
      <circle
        cx={cx}
        cy={cy}
        r={rimR - 6}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1.5"
      />

      {/* Rim bed */}
      <circle cx={cx} cy={cy} r={innerRimR} fill={hubColor} />

      {/* Spokes */}
      {spokes.map(({ x1, y1, x2, y2, key }) => (
        <line
          key={key}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={spokeColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      ))}

      {/* Spoke highlights (every other spoke slightly lighter) */}
      {spokes
        .filter((_, i) => i % 2 === 0)
        .map(({ x1, y1, x2, y2, key }) => (
          <line
            key={`h-${key}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        ))}

      {/* Hub flange */}
      <circle cx={cx} cy={cy} r={hubR + 8} fill={color} />
      <circle cx={cx} cy={cy} r={hubR + 6} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

      {/* Hub body */}
      <circle cx={cx} cy={cy} r={hubR} fill={color} />
      <circle cx={cx} cy={cy} r={hubR - 4} fill={hubColor} />

      {/* Hub axle */}
      <circle cx={cx} cy={cy} r={hubInnerR} fill={color} />
      <circle cx={cx} cy={cy} r={hubInnerR - 3} fill="rgba(255,255,255,0.08)" />

      {/* Valve stem */}
      <line x1={vx1} y1={vy1} x2={vx2} y2={vy2} stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={vx2} cy={vy2} r={3} fill="rgba(255,255,255,0.3)" />
    </svg>
  )
}
