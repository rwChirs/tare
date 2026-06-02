import { Sparkles, Loader2 } from 'lucide-react'
import { useLotteryStore } from '@/store/useLotteryStore'

export default function DrawButton() {
  const { isDrawing, startDraw, winner } = useLotteryStore()

  const handleClick = () => {
    if (!isDrawing) {
      startDraw()
    }
  }

  return (
    <div className="flex justify-center mt-8">
      <button
        onClick={handleClick}
        disabled={isDrawing}
        className={`
          px-12 py-5 text-xl font-bold rounded-2xl
          bg-gradient-to-r from-amber-500 to-yellow-400
          shadow-[0_0_30px_rgba(240,192,96,0.4)]
          transition-all duration-300
          hover:scale-105 hover:shadow-[0_0_50px_rgba(240,192,96,0.6)]
          hover:-translate-y-1
          disabled:opacity-60 disabled:cursor-not-allowed
          ${!isDrawing && !winner ? 'animate-pulse-glow' : ''}
        `}
        aria-label={isDrawing ? '抽奖中' : '开始抽奖'}
      >
        <div className="flex items-center gap-3">
          {isDrawing ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>抽奖中...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-6 h-6" />
              <span>开始抽奖</span>
            </>
          )}
        </div>
      </button>
    </div>
  )
}