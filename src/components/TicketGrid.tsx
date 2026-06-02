import { useLotteryStore } from '@/store/useLotteryStore'
import TicketCard from './TicketCard'

export default function TicketGrid() {
  const { tickets, highlightedIndex, winner } = useLotteryStore()

  return (
    <div className="w-full max-w-5xl mx-auto glass p-4 sm:p-6 relative z-10">
      <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-3 sm:gap-4">
        {tickets.map((ticket, index) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            isHighlighted={highlightedIndex === index}
            isWinner={winner?.id === ticket.id}
          />
        ))}
      </div>
    </div>
  )
}