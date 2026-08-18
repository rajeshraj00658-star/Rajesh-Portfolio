import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { useCountUp } from '../hooks/useCountUp'
import './ResultsOverview.css'

const metrics = [
  {
    value: 50,
    prefix: '₹',
    suffix: 'L+',
    label: 'Ad Spend Managed',
    desc: 'Across Meta Ads and Google Ads campaigns',
  },
  {
    value: 2,
    prefix: '₹',
    suffix: 'Cr+',
    label: 'Client Revenue',
    desc: 'Measurable revenue attributed to paid campaigns',
  },
  {
    value: 30,
    prefix: '',
    suffix: '+',
    label: 'Client Accounts',
    desc: 'Across education, services, and local business',
  },
  {
    value: 2,
    prefix: '',
    suffix: '+ Yrs',
    label: 'Experience',
    desc: 'Focused exclusively on performance marketing',
  },
]

function MetricItem({ m }) {
  const ref = useRef(null)
  const { triggered, count } = useCountUp(ref, m.value)

  return (
    <div className="results__metric" ref={ref}>
      <div className="results__metric-num">
        <span className="results__metric-prefix">{m.prefix}</span>
        <span className={`results__metric-val ${triggered ? 'results__metric-val--animated' : ''}`}>
          {count}
        </span>
        <span className="results__metric-suffix">{m.suffix}</span>
      </div>
      <p className="results__metric-label">{m.label}</p>
      <p className="results__metric-desc">{m.desc}</p>
    </div>
  )
}

export default function ResultsOverview() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="results section" id="results" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="results__header reveal">
          <span className="eyebrow">Verified Results</span>
          <h2 className="section-title">
            Performance That<br />
            <span className="accent-text">Can Be Measured.</span>
          </h2>
          <p className="section-subtitle">
            Real dashboards. Real outcomes. Screenshot-backed results from actual client accounts.
          </p>
        </div>

        {/* Metrics grid */}
        <div className="results__grid reveal reveal-delay-1">
          {metrics.map((m, i) => (
            <MetricItem key={i} m={m} />
          ))}
        </div>

        {/* Evidence strip */}
        <div className="results__evidence reveal reveal-delay-2">
          <div className="results__evidence-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M9 1.5L11.25 6.75H16.5L12.375 10.125L13.875 15.375L9 12.375L4.125 15.375L5.625 10.125L1.5 6.75H6.75L9 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="results__evidence-text">
            All metrics are screenshot-verified from Google Ads Manager, Meta Ads Manager, and client dashboards. Nothing staged.
          </p>
        </div>
      </div>
    </section>
  )
}
