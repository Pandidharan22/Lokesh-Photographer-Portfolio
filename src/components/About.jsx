import { useEffect, useRef } from "react";
import clientImage from "../assets/00.png";

/**
 * About Component
 * 
 * Displays photographer bio with client image featuring Chroma Grid effect.
 * 
 * Layout:
 * - Desktop: Two-column grid (image | text)
 * - Mobile: Single column (image stacked above text)
 * 
 * Features:
 * - Scroll reveal animations using Intersection Observer
 * - Chroma Grid effect on image (animated grid overlay)
 * - Responsive typography and spacing
 * - Highlights photographer name in accent color
 * 
 * @component
 */
export default function About() {
  // Refs for scroll reveal animation
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  /**
   * Scroll Reveal Effect
   * Observes elements and adds 'reveal-visible' class when they enter viewport
   * Triggers animation defined in CSS
   */
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,           // Trigger when 20% of element is visible
      rootMargin: '0px 0px -100px 0px'  // Start animation 100px before entering viewport
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    // Observe all three sections
    if (titleRef.current) observer.observe(titleRef.current);
    if (imageRef.current) observer.observe(imageRef.current);
    if (contentRef.current) observer.observe(contentRef.current);

    // Cleanup observer on unmount
    return () => observer.disconnect();
  }, []);

  return (
    <div id="about-section">
      {/* ===== SECTION TITLE ===== */}
      <h2 id="about-title" ref={titleRef} className="scroll-reveal">
        About Me
      </h2>

      {/* ===== TWO COLUMN LAYOUT ===== */}
      {/* Grid collapses to single column on mobile */}
      <div className="about-container">
        
        {/* LEFT COLUMN - Image with Chroma Grid Effect */}
        <div className="about-image-wrapper scroll-reveal" ref={imageRef}>
          {/* Chroma Grid: Animated grid overlay with vignette effect */}
          <div className="chroma-grid">
            <img 
              src={clientImage} 
              alt="Lokesh - Wedding Photographer" 
              className="about-image"
              loading="lazy"
            />
          </div>
        </div>

        {/* RIGHT COLUMN - Bio Content */}
        <div id="about-content" ref={contentRef} className="scroll-reveal">
          <p>
            Hi, I'm <span className="about-highlight">Lokesh</span>, a passionate wedding photographer 
            and editor based in Tiruttani, Tamil Nadu. I specialize in capturing the authentic emotions and beautiful 
            moments that make your special day truly unforgettable.
          </p>
          <p>
            With years of experience in wedding photography, I blend traditional storytelling with 
            contemporary techniques to create timeless images that you'll cherish for a lifetime. 
            Every wedding is unique, and I strive to reflect the personality and love of each couple 
            through my lens.
          </p>
        </div>
      </div>
    </div>
  );
}
