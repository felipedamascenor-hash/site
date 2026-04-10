import Header from './components/Header'
import Hero from './components/Hero'
import MainContent from './components/MainContent'
import EncontroOnline from './components/EncontroOnline'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#070e0a' }}>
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

export default App
