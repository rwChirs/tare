import { useEffect, useState } from 'react'

const COUNT = 60

interface Particle {
  id: number
  size: number
  left: number
  opacity: number
  delay: number
  color: string
}

export default function Background() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: COUNT }, (_, i) => ({
      id: i,
      size: 2 + Math.random() * 4,
      left: Math.random() * 100,
      opacity: 0.2 + Math.random() * 0.6,
      delay: Math.random() * 6,
      color: Math.random() > 0.6 ? '#f0c060' : '#ffffff',
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute bottom-[-20px] rounded-full animate-float"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  )
}