import { Routes, Route } from 'react-router-dom'
import LotteryPage from './pages/LotteryPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LotteryPage />} />
    </Routes>
  )
}

export default App