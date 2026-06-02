import Background from '../components/Background'
import TicketGrid from '../components/TicketGrid'
import DrawButton from '../components/DrawButton'
import AnimationOverlay from '../components/AnimationOverlay'
import ResultModal from '../components/ResultModal'

export default function LotteryPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative">
      <Background />

      <header className="text-center mb-8 relative z-10">
        <div className="glass inline-block px-10 py-5">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" />
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-gold tracking-[0.15em]"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            LUCKY DRAW
          </h1>
          <p className="text-white/40 text-sm mt-2 tracking-widest">
            共 200 张奖券 · 编号 001 至 200
          </p>
        </div>
      </header>

      <TicketGrid />

      <DrawButton />

      <AnimationOverlay />

      <ResultModal />
    </div>
  )
}