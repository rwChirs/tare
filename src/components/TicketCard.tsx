import { Ticket } from '@/store/useLotteryStore'

interface TicketCardProps {
  ticket: Ticket
  isHighlighted: boolean
  isWinner: boolean
}

export default function TicketCard({ ticket, isHighlighted, isWinner }: TicketCardProps) {
  const baseClasses = 'glass relative flex items-center justify-center w-full aspect-[4/5] transition-all duration-300 cursor-default'
  const highlightedClasses = isHighlighted
    ? ' glass-highlight scale-108 shadow-[0_0_25px_rgba(240,192,96,0.5)] border-amber-400'
    : ' hover:scale-105 hover:glass-highlight'
  const winnerClasses = isWinner
    ? ' border-amber-400 shadow-[0_0_30px_rgba(240,192,96,0.5)] animate-pulse-glow'
    : ''

  return (
    <div
      className={`${baseClasses} ${highlightedClasses} ${winnerClasses}`}
    >
      <span className={`font-bold text-lg sm:text-xl ${isWinner ? 'text-gold' : 'text-white/80'}`}>
        {ticket.number}
      </span>
      {isWinner && (
        <div className="absolute -top-2 -right-2 px-2 py-1 glass text-xs text-gold font-semibold rounded-lg">
          WIN
        </div>
      )}
    </div>
  )
}