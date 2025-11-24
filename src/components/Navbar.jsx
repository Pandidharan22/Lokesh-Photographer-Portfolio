import { useState, useEffect, useCallback } from "react";

/**
 * Navbar Component
 * 
 * Fixed navigation bar with scroll-aware styling and smooth scroll functionality.
 * 
 * Features:
 * - Transparent initially, gains background after scrolling past hero section
 * - Backdrop blur effect when scrolled
 * - Smooth scroll to sections with proper offset for fixed navbar
 * - Mobile-responsive with reduced height on smaller screens
 * - Click brand logo to return to top
 * 
 * Visual States:
 * - nav-glass: Transparent state (at top of page)
 * - nav-scrolled: Semi-transparent with blur (after scrolling)
 * 
 * @component
 */

// Navbar height constant - adjust if changing navbar size
// Used for scroll offset calculations to prevent content hiding under fixed navbar
const NAV_HEIGHT = 64;

export default function Navbar() {
  // Track whether user has scrolled past hero section
  const [isScrolled, setIsScrolled] = useState(false);

  /**
   * Scroll Event Handler
   * Shows navbar background after user scrolls past hero section (viewport height)
   * Subtracts 100px to trigger slightly before reaching the end of hero
   */
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight - 100);
    };

    // Attach scroll listener
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup listener on unmount to prevent memory leaks
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * Smooth Scroll to Section
   * Scrolls to target section with proper offset to account for fixed navbar
   * 
   * @param {string} id - The ID of the target section element
   */
  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    
    // Calculate offset based on screen size
    // Mobile needs less offset due to thinner navbar
    const isMobile = window.innerWidth <= 768;
    const yOffset = isMobile ? -NAV_HEIGHT + 62 : -NAV_HEIGHT + 64;
    
    // Calculate final scroll position
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    
    // Smooth scroll to position
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between fade-in-nav transition-all duration-300 ${
        isScrolled ? 'nav-scrolled' : 'nav-glass'
      }`}
      style={{ height: NAV_HEIGHT, paddingLeft: '3rem', paddingRight: '3rem' }}
      role="banner"
    >
      {/* ===== BRAND LOGO ===== */}
      {/* Click to scroll to top of page */}
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => scrollToId("hero")}
        aria-label="Go to Home"
      >
        <span id="nav-brand" className="text-xl tracking-wider">LOKESH</span>
      </div>

      {/* ===== NAVIGATION MENU ===== */}
      <nav aria-label="Main navigation">
        <ul className="flex items-center gap-6">
          {/* About Link */}
          <li>
            <button
              className="nav-link text-sm focus:outline-none"
              onClick={() => scrollToId("about")}
              aria-label="Navigate to About section"
            >
              About
            </button>
          </li>
          
          {/* Skills & Expertise Link */}
          <li>
            <button
              className="nav-link text-sm focus:outline-none"
              onClick={() => scrollToId("expertise")}
              aria-label="Navigate to Skills & Expertise section"
            >
              Skills & Expertise
            </button>
          </li>
          
          {/* Contact Link - Highlighted with accent color */}
          <li>
            <button
              className="nav-link nav-link-contact text-sm focus:outline-none"
              onClick={() => scrollToId("contact")}
              aria-label="Navigate to Contact section"
            >
              Get In Touch
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
