import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import './AccountSummary.css'

const focuses = [
  { label: 'Account Structure', desc: 'Built for performance' },
  { label: 'Tracking & Attribution', desc: 'Full-funnel visibility' },
  { label: 'Landing Pages & CRO', desc: 'Conversion-optimized' },
  { label: 'Creative Strategy', desc: 'Ad creative that converts' },
  { label: 'Lead Generation', desc: 'Qualified pipeline' },
  { label: 'Predictable Acquisition', desc: 'Scalable systems' },
]

export default function AccountSummary() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="account section" id="overview" ref={sectionRef}>
      <div className="container">
        <div className="account__grid">
          {/* Left */}
          <div className="account__left">
            <span className="eyebrow">Account Summary</span>
            <h2 className="section-title">
              The short version,<br />
              <span className="accent-text">before the receipts.</span>
            </h2>
            
            <p className="account__lead reveal">
              I'm a performance-driven growth marketer with 2+ years managing paid social and search campaigns across Meta Ads and Google Ads.
            </p>
            
            <p className="account__body reveal reveal-delay-1">
              My work goes beyond running ads. Every engagement starts with understanding the full acquisition system — from the first impression to the final conversion. That means setting up proper tracking, building landing pages that actually convert, developing creatives that resonate, and structuring campaigns that optimise for the metrics that matter: qualified leads, meetings booked, and sales closed.
            </p>
            
            <p className="account__body reveal reveal-delay-2">
              The goal isn't to spend your budget. The goal is to build a <strong>predictable acquisition system</strong> that compounds over time.
            </p>

            <div className="account__stat reveal reveal-delay-3">
              <div className="account__stat-item">
                <span className="account__stat-num">₹50L+</span>
                <span className="account__stat-lbl">Ad Spend Managed</span>
              </div>
              <div className="account__stat-sep" />
              <div className="account__stat-item">
                <span className="account__stat-num">₹2Cr+</span>
                <span className="account__stat-lbl">Revenue Generated</span>
              </div>
            </div>
          </div>
          
          {/* Right: Focus areas */}
          <div className="account__right">
            <div className="account__focus-card reveal reveal-right reveal-delay-2">
              <p className="account__focus-title">Focus Areas</p>
              <ul className="account__focuses" role="list">
                {focuses.map((f, i) => (
                  <li key={i} className="account__focus-item">
                    <div className="account__focus-icon" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7l3.5 3.5L12 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <span className="account__focus-label">{f.label}</span>
                      <span className="account__focus-desc">{f.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              
              <div className="account__focus-footer">
                <div className="account__focus-badge">
                  <span className="hero__badge-dot" style={{width: 6, height: 6, background: 'var(--accent)', borderRadius: '50%', animation: 'badgePulse 2s ease-in-out infinite', display: 'inline-block'}} />
                  <span>Meta Ads &amp; Google Ads</span>
                </div>
                <div className="account__focus-badge">
                  <span>Vellore, Tamil Nadu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
