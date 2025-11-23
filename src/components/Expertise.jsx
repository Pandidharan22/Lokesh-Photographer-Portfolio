import React, { useEffect, useRef } from "react";

// Import SVG icons
import photoshopIcon from "../assets/skills/adobe-photoshop-icon.svg";
import premiereIcon from "../assets/skills/adobe-premiere-pro-icon.svg";
import afterEffectsIcon from "../assets/skills/adobe-after-effects-icon.svg";
import lightroomIcon from "../assets/skills/adobe-lightroom-icon.svg";
import davinciIcon from "../assets/skills/davinci-resolve.svg";

/**
 * Expertise Component
 * 
 * Displays photographer's skills and expertise with flowing menu animation
 */
export default function Expertise() {
  const titleRef = useRef(null);
  const descRef = useRef(null);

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
    if (descRef.current) observer.observe(descRef.current);

    return () => observer.disconnect();
  }, []);

  const skills = [
    { icon: photoshopIcon, alt: "Adobe Photoshop", name: "Adobe Photoshop" },
    { icon: premiereIcon, alt: "Adobe Premiere Pro", name: "Adobe Premiere Pro" },
    { icon: afterEffectsIcon, alt: "Adobe After Effects", name: "Adobe After Effects" },
    { icon: lightroomIcon, alt: "Adobe Lightroom", name: "Adobe Lightroom" },
    { icon: davinciIcon, alt: "DaVinci Resolve", name: "DaVinci Resolve" }
  ];

  return (
    <div id="expertise-section">
      <h2 id="expertise-title" ref={titleRef} className="scroll-reveal">Skills & Expertise</h2>
      
      <div id="expertise-description" ref={descRef} className="scroll-reveal">
        <p>
          With a comprehensive skill set spanning photography, videography, and post-production editing, 
          I bring your vision to life through every stage of the creative process. From capturing stunning 
          wedding moments to crafting cinematic narratives and perfecting every detail in post-production, 
          I utilize industry-leading tools to deliver exceptional results that exceed expectations.
        </p>
      </div>

      {/* Flowing Menu Animation */}
      <div className="flowing-menu">
        <div className="flowing-menu-track">
          {/* Duplicate items for seamless loop */}
          {[...skills, ...skills, ...skills].map((skill, index) => (
            <div key={index} className="flowing-menu-item">
              <img src={skill.icon} alt={skill.alt} className="skill-icon" />
              <span className="skill-tooltip">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
