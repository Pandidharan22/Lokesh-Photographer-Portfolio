import { useState, useEffect, useRef } from 'react';
import img1 from '../assets/stock img/jayesh-jalodara-bWQ6-0c_ZcM-unsplash.jpg';
import img2 from '../assets/stock img/rajesh-mishra-MeOiwmZwG_k-unsplash.jpg';
import img3 from '../assets/stock img/Screenshot 2025-11-24 103030.png';
import img4 from '../assets/stock img/Screenshot 2025-11-24 103312.png';

const Portfolio = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  const images = [
    { src: img1, alt: 'Portfolio Image 1' },
    { src: img2, alt: 'Portfolio Image 2' },
    { src: img3, alt: 'Portfolio Image 3' },
    { src: img4, alt: 'Portfolio Image 4' }
  ];

  // Scroll reveal effect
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

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <div className="portfolio-section">
      <h2 ref={titleRef} className="portfolio-title scroll-reveal">
        PORTFOLIO
      </h2>
      
      <div ref={sectionRef} className="carousel-container scroll-reveal">
        <div className="carousel-wrapper">
          {/* Previous Button */}
          <button 
            className="carousel-nav carousel-nav-prev" 
            onClick={goToPrevious}
            aria-label="Previous slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          {/* Carousel Track */}
          <div className="carousel-track">
            <div 
              className="carousel-slides"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={index} className="carousel-slide">
                  <div className="carousel-image-wrapper">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      className="carousel-image"
                      loading="lazy"
                    />
                    <div className="carousel-overlay"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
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

        {/* Dots Navigation */}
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
