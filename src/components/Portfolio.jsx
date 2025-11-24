import { useState, useEffect, useRef, useMemo, useCallback } from 'react';

// ===== PORTFOLIO IMAGE IMPORTS =====
import img1 from '../assets/stock img/jayesh-jalodara-bWQ6-0c_ZcM-unsplash.jpg';
import img2 from '../assets/stock img/rajesh-mishra-MeOiwmZwG_k-unsplash.jpg';
import img3 from '../assets/stock img/Screenshot 2025-11-24 103030.png';
import img4 from '../assets/stock img/Screenshot 2025-11-24 103312.png';

/**
 * Portfolio Component
 * 
 * Image carousel showcasing photographer's work.
 * 
 * Features:
 * - Auto-play carousel (4 second intervals)
 * - Manual navigation via arrow buttons and dot indicators
 * - Smooth slide transitions with cubic-bezier easing
 * - Image zoom effect on hover
 * - Scroll reveal animation
 * - Auto-play pauses for 8 seconds when user interacts
 * - Lazy loading for images
 * - Fully responsive with touch-friendly controls
 * 
 * Navigation:
 * - Arrow buttons: Previous/Next
 * - Dot indicators: Direct slide selection
 * - Auto-play: Cycles through slides automatically
 * 
 * @component
 */
const Portfolio = () => {
  // Carousel state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  // Refs for scroll reveal
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  // Memoize images array to prevent recreation
  const images = useMemo(() => [
    { src: img1, alt: 'Portfolio Image 1' },
    { src: img2, alt: 'Portfolio Image 2' },
    { src: img3, alt: 'Portfolio Image 3' },
    { src: img4, alt: 'Portfolio Image 4' }
  ], []);

  /**
   * Scroll Reveal Effect
   * Animates section when entering viewport
   */
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    if (titleRef.current) observer.observe(titleRef.current);
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  /**
   * Auto-Play Carousel Effect
   * Advances to next slide every 4 seconds when auto-play is enabled
   */
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  /**
   * Navigate to Specific Slide
   * Pauses auto-play for 8 seconds after manual selection
   */
  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  }, []);

  /**
   * Navigate to Previous Slide
   * Wraps around to last slide when at beginning
   */
  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  }, [images.length]);

  /**
   * Navigate to Next Slide
   * Wraps around to first slide when at end
   */
  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  }, [images.length]);

  return (
    <div className="portfolio-section">
      {/* ===== SECTION TITLE ===== */}
      <h2 ref={titleRef} className="portfolio-title scroll-reveal">
        PORTFOLIO
      </h2>
      
      {/* ===== CAROUSEL CONTAINER ===== */}
      <div ref={sectionRef} className="carousel-container scroll-reveal">
        <div className="carousel-wrapper">
          
          {/* PREVIOUS BUTTON */}
          <button 
            className="carousel-nav carousel-nav-prev" 
            onClick={goToPrevious}
            aria-label="Previous slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          {/* CAROUSEL TRACK - Container for slides */}
          <div className="carousel-track">
            {/* SLIDES WRAPPER - Translates horizontally to show different slides */}
            <div 
              className="carousel-slides"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {/* Render all slides - only one visible at a time */}
              {images.map((image, index) => (
                <div key={index} className="carousel-slide">
                  <div className="carousel-image-wrapper">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      className="carousel-image"
                      loading="lazy" // Lazy load for performance
                    />
                    {/* Gradient overlay for depth */}
                    <div className="carousel-overlay"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NEXT BUTTON */}
          <button 
            className="carousel-nav carousel-nav-next" 
            onClick={goToNext}
            aria-label="Next slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>

        {/* DOT NAVIGATION - Direct slide selection */}
        <div className="carousel-dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
