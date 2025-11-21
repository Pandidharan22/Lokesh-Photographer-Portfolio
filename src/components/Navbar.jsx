import React from "react";

const NAV_HEIGHT = 64; // adjust if you change the navbar height

export default function Navbar() {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    // compute top offset to avoid content hiding under the fixed navbar
    const yOffset = -NAV_HEIGHT + 8; // 8px gap
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 nav-glass flex items-center justify-between"
      style={{ height: NAV_HEIGHT, paddingLeft: '3rem', paddingRight: '3rem' }}
      role="banner"
    >
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => scrollToId("hero")}
        aria-label="Go to Home"
      >
        <span className="text-xl font-bold tracking-wider text-white">LOKESH</span>
      </div>

      <nav aria-label="Main navigation">
        <ul className="flex items-center gap-6">
          <li>
            <button
              className="text-sm hover:underline focus:outline-none text-white"
              onClick={() => scrollToId("hero")}
            >
              Home
            </button>
          </li>
          <li>
            <button
              className="text-sm hover:underline focus:outline-none text-white"
              onClick={() => scrollToId("about")}
            >
              About
            </button>
          </li>
          <li>
            <button
              className="text-sm hover:underline focus:outline-none text-white"
              onClick={() => scrollToId("contact")}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
