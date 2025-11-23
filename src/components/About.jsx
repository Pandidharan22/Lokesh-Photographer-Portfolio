import React, { useEffect, useRef } from "react";
import clientImage from "../assets/00.png";

/**
 * About Component
 * 
 * Displays photographer bio with image and Chroma Grid effect
 */
export default function About() {
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    if (titleRef.current) observer.observe(titleRef.current);
    if (imageRef.current) observer.observe(imageRef.current);
    if (contentRef.current) observer.observe(contentRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div id="about-section">
      {/* Section Title */}
      <h2 id="about-title" ref={titleRef} className="scroll-reveal">
        About Me
      </h2>

      {/* Two Column Layout */}
      <div className="about-container">
        {/* Left Side - Image with Chroma Grid */}
        <div className="about-image-wrapper scroll-reveal" ref={imageRef}>
          <div className="chroma-grid">
            <img src={clientImage} alt="Lokesh - Wedding Photographer" className="about-image" />
          </div>
        </div>

        {/* Right Side - Content */}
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
