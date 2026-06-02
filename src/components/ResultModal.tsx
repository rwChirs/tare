import { useRef, useEffect } from 'react'
import { Sparkles, RotateCcw, X } from 'lucide-react'
import { useLotteryStore } from '@/store/useLotteryStore'

export default function ResultModal() {
  const { showResult, winner, closeResult, resetDraw } = useLotteryStore()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!showResult || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.parentElement!.clientWidth
    canvas.height = canvas.parentElement!.clientHeight

    const particles: {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      color: string
      alpha: number
      decay: number
    }[] = []

    const colors = ['#f0c060', '#f5d78c', '#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#6c5ce7', '#00b894']

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.5) * 12 - 3,
        size: 3 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.01 + Math.random() * 0.02,
      })
    }

    let animId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.1
        p.alpha -= p.decay

        if (p.alpha > 0) {
          ctx.save()
          ctx.globalAlpha = p.alpha
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      })

      if (particles.some((p) => p.alpha > 0)) {
        animId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
    }
  }, [showResult])

  if (!showResult || !winner) return null

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeResult} />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-40"
      />

      <div className="glass relative z-50 max-w-md w-full mx-4 p-8 flex flex-col items-center gap-6 animate-[scaleIn_0.5s_ease-out]">
        <style>{`
          @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
        `}</style>

        <div className="flex items-center gap-2 text-amber-400">
          <Sparkles className="w-6 h-6" />
          <span className="text-lg font-semibold tracking-widest font-cinzel">CONGRATULATIONS</span>
          <Sparkles className="w-6 h-6" />
        </div>

        <div className="glass px-10 py-6">
          <span className="text-gold text-7xl font-bold font-cinzel tracking-widest">
            {winner.number}
          </span>
        </div>

        <p className="text-white/70 text-lg">恭喜中奖！</p>

        <div className="flex gap-4 mt-2">
          <button
            onClick={closeResult}
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:glass-highlight transition-all duration-300 text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
            <span>关闭</span>
          </button>
          <button
            onClick={resetDraw}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:shadow-[0_0_30px_rgba(240,192,96,0.5)] transition-all duration-300 font-semibold"
          >
            <RotateCcw className="w-5 h-5" />
            <span>再来一次</span>
          </button>
        </div>
      </div>
    </div>
  )
}