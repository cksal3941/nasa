import './index.css'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import LiveMissions from './components/LiveMissions'
import NewsAPOD from './components/NewsAPOD'
import EarthData from './components/EarthData'
import Technology from './components/Technology'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ background: '#050508', minHeight: '100vh' }}>
      <Navigation />
      <main>
        <Hero />
        <LiveMissions />
        <NewsAPOD />
        <EarthData />
        <Technology />
      </main>
      <Footer />
    </div>
  )
}
