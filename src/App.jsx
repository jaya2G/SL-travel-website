import { useEffect } from 'react'
import './App.css'
import Hero from './components/Hero'
import Destinations from './components/Destinations'
import Experiences from './components/Experiences'
import LuxuryStays from './components/LuxuryStays'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import Gallery from './components/Gallery'
import Map3D from './components/Map3D'
import Testimonials from './components/Testimonials'
import CallToAction from './components/CallToAction'

function App() {
  return (
    <div className="app-container">
      <Navigation />
      <Hero />
      <Map3D />
      <Destinations />
      <Experiences />
      <LuxuryStays />
      <Gallery />
      <Testimonials />
      <CallToAction />
      <Footer />
      <Chatbot />
    </div>
  )
}

export default App
