import { create } from 'zustand'

export interface Ticket {
  id: number
  number: string
}

function generateTickets(count: number): Ticket[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    number: String(i + 1).padStart(3, '0'),
  }))
}

interface LotteryState {
  tickets: Ticket[]
  isDrawing: boolean
  winner: Ticket | null
  highlightedIndex: number | null
  showResult: boolean
  startDraw: () => void
  resetDraw: () => void
  closeResult: () => void
}

export const useLotteryStore = create<LotteryState>((set, get) => ({
  tickets: generateTickets(200),
  isDrawing: false,
  winner: null,
  highlightedIndex: null,
  showResult: false,

  startDraw: () => {
    const { tickets } = get()
    set({ isDrawing: true, winner: null, showResult: false })

    const totalTickets = tickets.length

    const pickWinner = () => Math.floor(Math.random() * totalTickets)

    const winnerIndex = pickWinner()

    let currentIndex = pickWinner()

    const fastPhase = () => {
      const timers: ReturnType<typeof setTimeout>[] = []

      const runFast = () => {
        currentIndex = (currentIndex + 1 + Math.floor(Math.random() * 10)) % totalTickets
        set({ highlightedIndex: currentIndex })
        const timer = setTimeout(runFast, 40 + Math.random() * 20)
        timers.push(timer)
      }

      runFast()

      setTimeout(() => {
        timers.forEach(clearTimeout)

        const slowTimers: ReturnType<typeof setTimeout>[] = []
        let slowInterval = 80

        const runSlow = () => {
          if (slowInterval >= 400) {
            slowTimers.forEach(clearTimeout)
            set({
              highlightedIndex: winnerIndex,
              isDrawing: false,
              winner: tickets[winnerIndex],
              showResult: true,
            })
            return
          }

          currentIndex = (currentIndex + 1) % totalTickets
          set({ highlightedIndex: currentIndex })

          slowInterval += 20 + Math.random() * 30
          const timer = setTimeout(runSlow, slowInterval)
          slowTimers.push(timer)
        }

        runSlow()
      }, 1500)
    }

    fastPhase()
  },

  resetDraw: () => {
    set({
      isDrawing: false,
      winner: null,
      highlightedIndex: null,
      showResult: false,
    })
    get().startDraw()
  },

  closeResult: () => {
    set({ showResult: false })
  },
}))