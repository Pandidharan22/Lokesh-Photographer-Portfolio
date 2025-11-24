import { useState, useEffect, useMemo } from 'react'
import Navbar from "./components/Navbar";
import HeroParallax from "./components/HeroParallax";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Portfolio from "./components/Portfolio";
import Footer from "./components/Footer";

import './App.css'

/**
 * Main App Component
 * 
 * Root component that orchestrates the entire portfolio website.
 * Features:
 * - Photography-themed loading screen with animated text transitions
 * - Full-page sections: Hero, About, Skills & Expertise, Portfolio, Contact
 * - Smooth scroll navigation with fixed navbar
 * - Mobile-responsive layout
 * 
 * @component
 */
function App() {
  // Loading state management
  const [isLoading, setIsLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Cleaning the lens...");

  // Memoize loading messages to prevent recreation on each render
  const loadingMessages = useMemo(() => [
    "Cleaning the lens...",
    "Setting up the Camera...",
    "Adjusting Focus..."
  ], []);

  /**
   * Loading Screen Effect
   * Cycles through photography-themed messages every 1.5 seconds
   * Total loading time: 4.5 seconds
   */
  useEffect(() => {
    let currentIndex = 0;

    // Update loading text every 1.5 seconds
    const textInterval = setInterval(() => {
      currentIndex++;
      if (currentIndex < loadingMessages.length) {
        setLoadingText(loadingMessages[currentIndex]);
      }
    }, 1500);

    // Hide loader after all messages are shown (3 messages × 1.5s = 4.5s)
    const hideTimer = setTimeout(() => {
      setIsLoading(false);
    }, 4500);

    // Cleanup intervals on unmount
    return () => {
      clearInterval(textInterval);
      clearTimeout(hideTimer);
    };
  }, [loadingMessages]);

  return (
    <>
      {/* ===== LOADING SCREEN ===== */}
      {/* Full-screen overlay with photography-themed loading messages */}
      {/* Fades out after 4.5 seconds via CSS animation */}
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

      {/* ===== MAIN CONTENT ===== */}
      <div className="min-h-screen bg-neutral-900 text-white">
        {/* Fixed Navigation Bar - appears after scrolling past hero */}
        <Navbar />
        
        <main>
          {/* ===== HERO SECTION ===== */}
          {/* Full-viewport Three.js parallax scene with photographer name */}
          <section id="hero" className="w-full">
            <HeroParallax />
          </section>

          {/* ===== ABOUT SECTION ===== */}
          {/* Two-column layout: photographer bio and client image with Chroma Grid effect */}
          {/* scroll-mt-16: Offset for fixed navbar when scrolling to section */}
          <section id="about" className="w-full scroll-mt-16" style={{marginBottom: '0'}}>
            <div style={{width: '100%', padding: '0'}}>
              <About />
            </div>
          </section>

          {/* ===== SKILLS & EXPERTISE SECTION ===== */}
          {/* Flowing menu animation with editing software icons */}
          <section id="expertise" className="w-full scroll-mt-16" style={{marginTop: '0'}}>
            <div style={{width: '100%', padding: '0'}}>
              <Expertise />
            </div>
          </section>

          {/* ===== PORTFOLIO SECTION ===== */}
          {/* Image carousel with auto-play and manual navigation */}
          <section id="portfolio" className="w-full scroll-mt-16" style={{marginTop: '0'}}>
            <div style={{width: '100%', padding: '0'}}>
              <Portfolio />
            </div>
          </section>

          {/* ===== CONTACT SECTION ===== */}
          {/* Footer component containing contact information */}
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
