import { useState, useEffect } from 'react'
import Navbar from "./components/Navbar";
import HeroParallax from "./components/HeroParallax";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Portfolio from "./components/Portfolio";
import Footer from "./components/Footer";

import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Cleaning the lens...");

  useEffect(() => {
    // Loading text sequence - each displays for 1 second
    const loadingMessages = [
      "Cleaning the lens...",
      "Setting up the Camera...",
      "Adjusting Focus..."
    ];

    let currentIndex = 0;

    // Change text every 1 second
    const textInterval = setInterval(() => {
      currentIndex++;
      if (currentIndex < loadingMessages.length) {
        setLoadingText(loadingMessages[currentIndex]);
      }
    }, 1500);

    // Hide loader after all messages are shown (4.5 seconds total)
    const hideTimer = setTimeout(() => {
      setIsLoading(false);
    }, 4500);

    return () => {
      clearInterval(textInterval);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <>
      {/* Loading overlay */}
      {isLoading && (
        <div className="page-loader">
          <div className="loader-content">
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '2rem', color: '#FFC45D' }}>
              LOKESH
            </h2>
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400, fontSize: '0.875rem', color: '#CED3DC', marginTop: '0.5rem' }}>
              {loadingText}
            </p>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-neutral-900 text-white">
        <Navbar />
        <main>
          <section id="hero" className="w-full">
            <HeroParallax />
          </section>

          <section id="about" className="w-full scroll-mt-16" style={{marginBottom: '0'}}>
            <div style={{width: '100%', padding: '0'}}>
              <About />
            </div>
          </section>

          <section id="expertise" className="w-full scroll-mt-16" style={{marginTop: '0'}}>
            <div style={{width: '100%', padding: '0'}}>
              <Expertise />
            </div>
          </section>

          <section id="portfolio" className="w-full scroll-mt-16" style={{marginTop: '0'}}>
            <div style={{width: '100%', padding: '0'}}>
              <Portfolio />
            </div>
          </section>

          <section id="contact" className="w-full scroll-mt-16" style={{marginTop: '0'}}>
            <div id="contact-section">
              <Footer/>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}

export default App
