import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TopBar from './components/pages/TopBar'
import Navbar from './components/pages/Navbar'
import Hero from './components/pages/Hero'
import Categories from './components/pages/Categories'
import RecentProducts from './components/pages/RecentProducts'
import CTABanner from './components/pages/CTABanner'
import Footer from './components/pages/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
     <div className="min-h-screen flex flex-col">
      <TopBar />
      <Navbar />
      <Hero />
      <main className="flex-1">
        <Categories />
        <RecentProducts />
        <CTABanner />
      </main>
      <Footer />

    </div>
  )
}

export default App
