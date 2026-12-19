import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import SearchModal from './components/SearchModal'
import Toast from './components/Toast'
import { PlannerProvider } from './context/PlannerContext'
import AboutPage from './pages/AboutPage'
import AttractionsPage from './pages/AttractionsPage'
import CitiesPage from './pages/CitiesPage'
import CityDetailPage from './pages/CityDetailPage'
import ExploreItalyPage from './pages/ExploreItalyPage'
import FoodPage from './pages/FoodPage'
import HomePage from './pages/HomePage'
import HotelsPage from './pages/HotelsPage'
import NotFoundPage from './pages/NotFoundPage'
import TravelPlannerPage from './pages/TravelPlannerPage'

function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-italy-cream text-italy-ink">
      <ScrollToTop />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExploreItalyPage />} />
          <Route path="/cities" element={<CitiesPage />} />
          <Route path="/cities/:slug" element={<CityDetailPage />} />
          <Route path="/attractions" element={<AttractionsPage />} />
          <Route path="/food" element={<FoodPage />} />
          <Route path="/hotels" element={<HotelsPage />} />
          <Route path="/planner" element={<TravelPlannerPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <PlannerProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </PlannerProvider>
  )
}
