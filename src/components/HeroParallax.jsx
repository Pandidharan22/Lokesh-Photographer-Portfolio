import React from "react";
import gopuram from "../assets/gopuram.png";

/**
 * Placeholder hero (full-bleed) using the temple image for layout.
 * This will be replaced by the R3F parallax Canvas in the next step.
 */
export default function HeroParallax() {
  return (
    <div className="w-full relative overflow-hidden bg-black">
      <div className="w-full fullscreen-hero relative">
        {/* Full-bleed background image - object-cover ensures it fills the area */}
        <img
          src={gopuram}
          alt="Tiruttani temple"
          className="absolute inset-0 object-cover w-full h-full"
        />

        {/* Title overlay centered */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-wide text-white drop-shadow-lg">
              LOKESH
            </h1>
            <p className="mt-3 text-lg md:text-xl text-gray-200">Wedding Photographer & Editor</p>
          </div>
        </div>
      </div>
    </div>
  );
}
