import React, { useEffect, useRef } from "react";

/**
 * Expertise Component
 * 
 * Displays photographer's skills and expertise as a separate section
 */
export default function Expertise() {
  const titleRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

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
    if (card1Ref.current) observer.observe(card1Ref.current);
    if (card2Ref.current) observer.observe(card2Ref.current);
    if (card3Ref.current) observer.observe(card3Ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div id="expertise-section">
      <h2 id="expertise-title" ref={titleRef} className="scroll-reveal">Expertise</h2>
      <div className="skills-grid">
        {/* Skill Card 1 */}
        <div className="skill-card scroll-reveal" ref={card1Ref}>
          <h4>Wedding Photography</h4>
          <p>
            Capturing candid moments and traditional ceremonies with artistic flair
          </p>
        </div>

        {/* Skill Card 2 */}
        <div className="skill-card scroll-reveal" ref={card2Ref}>
          <h4>Photo Editing</h4>
          <p>
            Professional retouching and color grading to enhance every image
          </p>
        </div>

        {/* Skill Card 3 */}
        <div className="skill-card scroll-reveal" ref={card3Ref}>
          <h4>Cinematic Storytelling</h4>
          <p>
            Creating visual narratives that tell your unique love story
          </p>
        </div>
      </div>
    </div>
  );
}
