import { useLotteryStore } from '@/store/useLotteryStore'

export default function AnimationOverlay() {
  const { isDrawing } = useLotteryStore()

  if (!isDrawing) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
      <div className="glass px-10 py-6 flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-amber-400 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
        <span className="text-amber-400 font-semibold text-xl tracking-widest">
          抽奖中...
        </span>
      </div>
    </div>
  )
}