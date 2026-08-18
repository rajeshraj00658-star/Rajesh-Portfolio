import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import './ContactCTA.css'

export default function ContactCTA() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="cta section" id="contact" ref={sectionRef}>
      <div className="section-grid-bg" aria-hidden="true" />
      <div className="cta__bg" aria-hidden="true">
        <div className="cta__glow cta__glow--1" />
        <div className="cta__glow cta__glow--2" />
      </div>
      
      <div className="container">
        <div className="cta__inner reveal">
          {/* Eyebrow */}
          <div className="cta__eyebrow">
            <span className="cta__dot" aria-hidden="true" />
            <span>Ready to Scale</span>
          </div>
          
          {/* Headline */}
          <h2 className="cta__headline">
            Let's put your<br />
            <span className="cta__headline-accent">ad spend to work.</span>
          </h2>
          
          {/* Supporting text */}
          <p className="cta__body">
            If your leads have gone quiet, or your sales team is spending more time chasing than closing, the funnel needs fixing. Let's put a reliable system in place.
          </p>
          
          {/* Buttons */}
          <div className="cta__buttons">
            <a
              href="mailto:rajesh@example.com"
              className="cta__btn cta__btn--primary"
              aria-label="Send email to Rajesh"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <rect x="2" y="4" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M2 6l7 5 7-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Email Me
            </a>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="cta__btn cta__btn--outline"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M9 1.5a7.5 7.5 0 00-6.5 11.25L1.5 16.5l3.875-1A7.5 7.5 0 109 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6.5 7a.5.5 0 001 0M11.5 11a.5.5 0 001 0M7 7c0 2.5 4 4.5 4 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Call / WhatsApp
            </a>
            <a
              href="https://linkedin.com/in/rajesh-t"
              className="cta__btn cta__btn--outline"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect on LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M6 8v5M6 6v.01M9 13v-2.5a1.5 1.5 0 013 0V13M9 10v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Connect on LinkedIn
            </a>
          </div>
          
          {/* Micro metrics */}
          <div className="cta__micro">
            <div className="cta__micro-item">
              <span className="cta__micro-val">₹50L+</span>
              <span className="cta__micro-lbl">Ad Spend</span>
            </div>
            <div className="cta__micro-sep" aria-hidden="true" />
            <div className="cta__micro-item">
              <span className="cta__micro-val">₹2Cr+</span>
              <span className="cta__micro-lbl">Revenue</span>
            </div>
            <div className="cta__micro-sep" aria-hidden="true" />
            <div className="cta__micro-item">
              <span className="cta__micro-val">30+</span>
              <span className="cta__micro-lbl">Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
