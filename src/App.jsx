import { useState } from 'react'
import Navbar from "./components/Navbar";
import HeroParallax from "./components/HeroParallax";
import About from "./components/About";
import Footer from "./components/Footer";

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="min-h-screen bg-neutral-900 text-white">
        <Navbar />
        <main>
          <section id="hero" className="w-full">
            <HeroParallax />
          </section>

          <section id="about" className="w-full py-20 scroll-mt-16" style={{width: '100%'}}>
            <div className="max-w-4xl mx-auto px-6" style={{maxWidth: '56rem', margin: '0 auto', padding: '0 1.5rem'}}>
              <About />
            </div>
          </section>

          <section id="contact" className="w-full py-20 scroll-mt-16" style={{width: '100%'}}>
            <div className="max-w-4xl mx-auto px-6" style={{maxWidth: '56rem', margin: '0 auto', padding: '0 1.5rem'}}>
              <Footer/>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}

export default App
