import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import StorePage from './pages/StorePage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import DogAssistant from './components/assistant/DogAssistant'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/service/:id" element={<ProductDetailsPage />} />
      </Routes>
      <DogAssistant />
    </Router>
  )
}