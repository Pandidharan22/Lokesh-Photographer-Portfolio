import React from "react";

/**
 * Footer Component (Contact Section)
 * 
 * Displays contact information including phone and email.
 * Serves as both footer and contact section for the portfolio.
 */
export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 py-16">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Contact Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-wide">
          Get In Touch
        </h2>
        
        <p className="text-lg text-gray-400">
          Let's capture your special moments together
        </p>

        {/* Contact Information */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-4">
          {/* Phone */}
          <div className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center group-hover:bg-neutral-700 transition-colors">
              <svg 
                className="w-6 h-6 text-gray-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" 
                />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-500">Phone</p>
              <a 
                href="tel:+919876543210" 
                className="text-lg font-medium hover:text-gray-300 transition-colors focus:outline-none focus:underline"
                aria-label="Call Lokesh"
              >
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center group-hover:bg-neutral-700 transition-colors">
              <svg 
                className="w-6 h-6 text-gray-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-500">Email</p>
              <a 
                href="mailto:lokesh.photography@example.com" 
                className="text-lg font-medium hover:text-gray-300 transition-colors focus:outline-none focus:underline"
                aria-label="Email Lokesh"
              >
                lokesh.photography@example.com
              </a>
            </div>
          </div>
        </div>

        {/* Footer Copyright */}
        <div className="pt-8 border-t border-neutral-800 mt-12">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Lokesh Photography. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
