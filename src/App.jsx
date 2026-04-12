import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import MainContent from './components/MainContent'
import EncontroOnline from './components/EncontroOnline'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import EventPage from './components/EventPage'

function Site() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0c0a07' }}>
      <Header />
      <main>
        <Hero />
        <MainContent />
        <EncontroOnline />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Site />} />
      <Route path="/evento/:slug" element={<EventPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App
