import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import './ExperienceTimeline.css'

const experiences = [
  {
    period: '2024 — Present',
    role: 'Growth / Performance Marketer',
    location: 'Vellore, Tamil Nadu',
    type: 'Independent / Consulting',
    description: 'Managing paid acquisition across Meta Ads and Google Ads for multiple clients across education, services, and local businesses. Focus on full-funnel performance — from campaign architecture to tracking setup to conversion optimization.',
    responsibilities: [
      'Managed 30+ client accounts across Meta Ads and Google Ads',
      'Built lead generation funnels focused on qualified pipeline, not just volume',
      'Set up tracking and attribution across all client accounts',
      'Developed creative strategy and A/B testing frameworks',
      'Optimised campaigns on lead quality and conversions, not just volume',
      'Generated ₹2Cr+ in measurable client revenue from ₹50L+ in managed ad spend',
    ],
    tags: ['Meta Ads', 'Google Ads', 'Lead Generation', 'Campaign Strategy', 'Performance Optimization'],
  },
  {
    period: '2022 — 2024',
    role: 'Digital Marketer',
    location: 'Vellore, Tamil Nadu',
    type: 'Agency / In-house',
    description: 'Worked across Meta Ads and Google Ads campaigns for client acquisition and performance optimization. Responsible for campaign reporting, creative performance analysis, and iterating on paid media strategy.',
    responsibilities: [
      'Ran Meta Ads and Google Ads campaigns across multiple verticals',
      'Managed client acquisition campaigns end-to-end',
      'Optimised campaign performance through iterative testing',
      'Produced campaign reports and strategic recommendations',
      'Built experience with audience research, creative strategy, and performance optimization',
    ],
    tags: ['Meta Ads', 'Google Ads', 'Client Acquisition', 'Performance Optimization', 'Campaign Reporting'],
  },
]

export default function ExperienceTimeline() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="experience section" id="experience" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="experience__header reveal">
          <span className="eyebrow">Transaction History</span>
          <h2 className="section-title">
            Where the returns have <span className="accent-text">actually come from.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="experience__timeline">
          <div className="experience__timeline-line" aria-hidden="true" />
          
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`experience__item reveal reveal-delay-${i + 1}`}
            >
              {/* Node */}
              <div className="experience__node" aria-hidden="true">
                <div className="experience__node-dot" />
                <div className="experience__node-ring" />
              </div>
              
              {/* Content */}
              <div className="experience__card card">
                {/* Top row */}
                <div className="experience__card-top">
                  <div>
                    <span className="experience__period">{exp.period}</span>
                    <h3 className="experience__role">{exp.role}</h3>
                    <div className="experience__meta">
                      <span className="experience__location">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M6 1C4.067 1 2.5 2.567 2.5 4.5c0 2.657 3.5 6.5 3.5 6.5s3.5-3.843 3.5-6.5C9.5 2.567 7.933 1 6 1zm0 5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="currentColor"/>
                        </svg>
                        {exp.location}
                      </span>
                      <span className="experience__type">{exp.type}</span>
                    </div>
                  </div>
                  <div className="experience__period-badge">
                    <span>{exp.period}</span>
                  </div>
                </div>
                
                {/* Description */}
                <p className="experience__desc">{exp.description}</p>
                
                {/* Responsibilities */}
                <ul className="experience__list" role="list">
                  {exp.responsibilities.map((r, j) => (
                    <li key={j} className="experience__list-item">
                      <span className="experience__list-bullet" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
                
                {/* Tags */}
                <div className="experience__tags" role="list" aria-label="Skills used">
                  {exp.tags.map(tag => (
                    <span key={tag} className="experience__tag" role="listitem">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
