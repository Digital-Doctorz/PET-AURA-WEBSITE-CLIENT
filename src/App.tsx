import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import StorePage from './pages/StorePage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import DogAssistant from './components/assistant/DogAssistant'

// On GitHub Pages the app is served from /<repo>/, so the router must use the
// Vite base path as its basename. At root ("/") this resolves to "/" as well.
const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'

export default function App() {
  return (
    <Router basename={basename}>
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