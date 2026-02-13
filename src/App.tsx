import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import InvoiceGenerator from './pages/InvoiceGenerator'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/generator" element={<InvoiceGenerator />} />
    </Routes>
  )
}

export default App
