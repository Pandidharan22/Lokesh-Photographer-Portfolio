import React from "react";

/**
 * About Component
 * 
 * Displays photographer bio, description, and skills.
 * Styled with Tailwind for consistency with the rest of the portfolio.
 */
export default function About() {
  return (
    <div className="text-center space-y-8">
      {/* Section Title */}
      <h2 className="text-4xl md:text-5xl font-bold tracking-wide">
        About Me
      </h2>

      {/* Bio/Description */}
      <div className="space-y-4 text-gray-300 leading-relaxed">
        <p className="text-lg md:text-xl">
          Hi, I'm <span className="text-white font-semibold">Lokesh</span>, a passionate wedding photographer 
          and editor based in Tamil Nadu. I specialize in capturing the authentic emotions and beautiful 
          moments that make your special day truly unforgettable.
        </p>
        <p className="text-base md:text-lg">
          With years of experience in wedding photography, I blend traditional storytelling with 
          contemporary techniques to create timeless images that you'll cherish for a lifetime. 
          Every wedding is unique, and I strive to reflect the personality and love of each couple 
          through my lens.
        </p>
      </div>

      {/* Skills Section */}
      <div className="pt-6">
        <h3 className="text-2xl md:text-3xl font-semibold mb-6">Skills & Expertise</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {/* Skill Card 1 */}
          <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700 hover:border-neutral-600 transition-colors">
            <h4 className="text-xl font-bold mb-2">Wedding Photography</h4>
            <p className="text-sm text-gray-400">
              Capturing candid moments and traditional ceremonies with artistic flair
            </p>
          </div>

          {/* Skill Card 2 */}
          <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700 hover:border-neutral-600 transition-colors">
            <h4 className="text-xl font-bold mb-2">Photo Editing</h4>
            <p className="text-sm text-gray-400">
              Professional retouching and color grading to enhance every image
            </p>
          </div>

          {/* Skill Card 3 */}
          <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700 hover:border-neutral-600 transition-colors">
            <h4 className="text-xl font-bold mb-2">Cinematic Storytelling</h4>
            <p className="text-sm text-gray-400">
              Creating visual narratives that tell your unique love story
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
