import React from "react";

/**
 * Footer Component (Contact Section)
 * 
 * Serves as both the contact section and footer for the portfolio.
 * Displays contact information with interactive icons and copyright notice.
 * 
 * Features:
 * - Phone and email contact with clickable links
 * - Hover effects on icons
 * - Responsive layout (two-column desktop, single-column mobile)
 * - Dynamic copyright year
 * - Accent color highlights (#638475)
 * - Gradient background matching overall theme
 * 
 * Contact Methods:
 * - Phone: +91 9500556822 (clickable tel: link)
 * - Email: smnphotographytrt@gmail.com (clickable mailto: link)
 * 
 * @component
 */
export default function Footer() {
  return (
    <footer className="contact-footer" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      <div style={{ maxWidth: '70rem', margin: '0 auto', textAlign: 'center' }}>
        
        {/* ===== CONTACT SECTION TITLE ===== */}
        <h2 className="contact-title">
          Get In Touch
        </h2>
        
        <p className="contact-subtitle">
          Let's capture your special moments together
        </p>

        {/* ===== CONTACT INFORMATION ===== */}
        {/* Two-column layout on desktop, stacks on mobile */}
        <div className="contact-info-container">
          
          {/* PHONE CONTACT */}
          <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="contact-icon-wrapper" style={{ 
              width: '3.5rem', 
              height: '3.5rem', 
              background: 'rgba(255, 196, 93, 0.1)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              transition: 'background 0.3s',
              flexShrink: 0
            }}>
              <svg 
                className="contact-icon"
                style={{ width: '1.75rem', height: '1.75rem', color: '#FFC45D' }}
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
            <div className="contact-details" style={{ textAlign: 'left' }}>
              <p className="contact-label" style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 500,
                fontSize: '0.75rem',
                color: '#638475',
                marginBottom: '0.25rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}>
                Phone
              </p>
              <a 
                href="tel:+919876543210" 
                className="contact-value"
                style={{ 
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '1.125rem',
                  color: '#CED3DC',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  display: 'block'
                }}
                aria-label="Call Lokesh"
              >
                +91 9500556822
              </a>
            </div>
          </div>

          {/* EMAIL CONTACT */}
          <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="contact-icon-wrapper" style={{ 
              width: '3.5rem', 
              height: '3.5rem', 
              background: 'rgba(255, 196, 93, 0.1)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              transition: 'background 0.3s',
              flexShrink: 0
            }}>
              <svg 
                className="contact-icon"
                style={{ width: '1.75rem', height: '1.75rem', color: '#FFC45D' }}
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
            <div className="contact-details" style={{ textAlign: 'left' }}>
              <p className="contact-label" style={{ 
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 500,
                fontSize: '0.75rem',
                color: '#638475',
                marginBottom: '0.25rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}>
                Email
              </p>
              <a 
                href="mailto:lokesh.photography@example.com" 
                className="contact-value"
                style={{ 
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '1.125rem',
                  color: '#CED3DC',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  display: 'block',
                  wordBreak: 'break-word'
                }}
                aria-label="Email Lokesh"
              >
                smnphotographytrt@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* ===== FOOTER COPYRIGHT ===== */}
        {/* Dynamic year updates automatically */}
        <div style={{ 
          paddingTop: '3rem', 
          marginTop: '3rem'
        }}>
          <p style={{ 
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 400,
            fontSize: '0.875rem',
            color: '#638475',
            letterSpacing: '0.025em'
          }}>
            © {new Date().getFullYear()} SMN Photography. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
