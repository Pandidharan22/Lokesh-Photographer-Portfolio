import React from "react";

const NAV_HEIGHT = 64; // adjust if you change the navbar height

export default function Navbar() {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    // compute top offset to avoid content hiding under the fixed navbar
    const yOffset = -NAV_HEIGHT + 64; // Extra pixel to hide hero completely
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 nav-glass flex items-center justify-between fade-in-nav"
      style={{ height: NAV_HEIGHT, paddingLeft: '3rem', paddingRight: '3rem' }}
      role="banner"
    >
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => scrollToId("hero")}
        aria-label="Go to Home"
      >
        <span id="nav-brand" className="text-xl tracking-wider">LOKESH</span>
      </div>

      <nav aria-label="Main navigation">
        <ul className="flex items-center gap-6">
          <li>
            <button
              className="nav-link text-sm focus:outline-none"
              onClick={() => scrollToId("about")}
            >
              About
            </button>
          </li>
          <li>
            <button
              className="nav-link text-sm focus:outline-none"
              onClick={() => scrollToId("expertise")}
            >
              Skills & Expertise
            </button>
          </li>
          <li>
            <button
              className="nav-link nav-link-contact text-sm focus:outline-none"
              onClick={() => scrollToId("contact")}
            >
              Get In Touch
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
