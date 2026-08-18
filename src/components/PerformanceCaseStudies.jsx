import { useState, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import Lightbox from './Lightbox'
import './PerformanceCaseStudies.css'

const caseStudies = [
  {
    id: 'cs1',
    number: '01',
    badge: 'Automotive / Education',
    title: 'From Junk Leads to 100+ Leads & 40+ Conversions Every Month',
    challenge: [
      'Junk and low-quality leads flooding the pipeline',
      'Relying heavily on broad image ads with no targeting precision',
      'Low sales conversion rate despite high ad spend',
    ],
    strategy: [
      'Targeted the right audience based on buyer intent signals',
      'Introduced offer-focused creatives designed for conversion',
      'Used customer testimonials and social proof to build trust',
      'Optimised campaigns on lead quality & conversions — not just volume',
    ],
    metrics: [
      { value: '0 → 2,000+', label: 'Followers Gained in 3 Months' },
      { value: '500+ /mo', label: 'Leads at Peak, Driving Sales' },
      { value: '100+ /mo', label: 'Sustained Qualified Leads' },
      { value: '40+ /mo', label: 'Sustained Conversions' },
    ],
    images: [
      { 
        src: '/assets/cs1-1.jpg', 
        alt: 'Google Ads dashboard',
        caption: 'Google Ads – Live campaign manager, Ben Motor Zone'
      },
      { 
        src: '/assets/cs1-2.jpg', 
        alt: 'Meta Ads Manager dashboard',
        caption: 'Meta Ads Manager – 43 live campaigns, Ben Motor Zone'
      }
    ],
    result: 'Transformed an underperforming account from junk leads to a system generating 100+ qualified leads and 40+ sales conversions consistently every month.',
  },
  {
    id: 'cs2',
    number: '02',
    badge: 'Education Institute',
    title: 'From Junk Leads to 500+ Website Conversions & 40+ Enrollments',
    challenge: [
      'Junk and low-quality leads from broad targeting',
      'Relying mainly on static image ads',
      'Low actual conversions across Meta Ads, WhatsApp & online courses',
    ],
    strategy: [
      'Targeted the right audience for each course line',
      'Introduced educational, value-driven creatives',
      'Optimised campaigns to attract higher-intent prospects',
    ],
    metrics: [
      { value: '300+', label: 'Website Conversions' },
      { value: '40+', label: 'Course Enrollments' },
      { value: '3', label: 'Course Units Scaled Together' },
    ],
    images: [
      { 
        src: '/assets/cs2.jpg', 
        alt: 'Meta Ads Manager dashboard showing workshop website conversions',
        caption: 'Meta Ads Manager – Website conversions for Workshop campaigns'
      },
    ],
    result: 'Built a scalable lead system across 3 course units — moving from junk leads to 300+ real website conversions and 40+ paying course enrollments.',
  },
  {
    id: 'cs3',
    number: '03',
    badge: 'Education Institute — Chennai',
    title: 'From Junk Leads to 100+ Qualified Meetings & 40+ Enrollments/Month',
    challenge: [
      'No proper funnel in place for lead qualification',
      'Junk and unqualified leads overwhelming the sales team',
      'Low-intent enquiries and difficult follow-ups',
    ],
    strategy: [
      'Rebuilt the full lead-gen process — targeting, offers, qualification, and follow-up',
      'Better qualified leads and more predictable admissions',
      '100+ qualified meetings and 40+ enrollments every month',
    ],
    metrics: [
      { value: '100+ /mo', label: 'Qualified Meetings Booked' },
      { value: '40+ /mo', label: 'Enrollments, ₹1,000 Value Each' },
      { value: '2 months', label: 'Time to Full Run-Rate' },
    ],
    images: [
      { 
        src: '/assets/cs3.jpg', 
        alt: 'Meta Ads Manager campaign dashboard showing qualified meetings and enrollment data',
        caption: 'Meta Ads Manager – Lead Generation & Enrollment campaigns' 
      },
    ],
    result: 'In just 2 months, transformed a broken lead pipeline into a machine delivering 100+ qualified meetings and 40+ ₹1,000-value enrollments per month.',
  },
]

function CaseStudyCard({ cs }) {
  const [lightboxImg, setLightboxImg] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const cardRef = useRef(null)
  useReveal(cardRef)

  return (
    <>
      <article className="cs-card reveal" ref={cardRef} id={cs.id}>
        {/* Card header */}
        <div className="cs-card__header">
          <div className="cs-card__meta">
            <span className="cs-card__number">Case Study {cs.number}</span>
            <span className="cs-card__badge">{cs.badge}</span>
          </div>
          <div className="cs-card__verified">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1L8.63 4.83L13 5.27L9.85 8.15L10.77 12.5L7 10.27L3.23 12.5L4.15 8.15L1 5.27L5.37 4.83L7 1Z" fill="currentColor"/>
            </svg>
            Verified — Live Account
          </div>
        </div>
        
        <h3 className="cs-card__title">{cs.title}</h3>
        
        {/* Metrics */}
        <div className="cs-card__metrics" role="list">
          {cs.metrics.map((m, i) => (
            <div key={i} className="cs-card__metric" role="listitem">
              <span className="cs-card__metric-val">{m.value}</span>
              <span className="cs-card__metric-lbl">{m.label}</span>
            </div>
          ))}
        </div>
        
        {/* Challenge / Strategy */}
        <div className="cs-card__body">
          <div className="cs-card__col">
            <h4 className="cs-card__col-title">Challenge</h4>
            <ul className="cs-card__list" role="list">
              {cs.challenge.map((c, i) => (
                <li key={i} className="cs-card__list-item">
                  <span className="cs-card__list-bullet cs-card__list-bullet--red" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="cs-card__col">
            <h4 className="cs-card__col-title cs-card__col-title--green">Strategy</h4>
            <ul className="cs-card__list" role="list">
              {cs.strategy.map((s, i) => (
                <li key={i} className="cs-card__list-item">
                  <span className="cs-card__list-bullet cs-card__list-bullet--green" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Result */}
        <div className="cs-card__result">
          <span className="cs-card__result-label">Result</span>
          <p className="cs-card__result-text">{cs.result}</p>
        </div>
        
        {/* Evidence */}
        <div className="cs-card__evidence">
          <div className="cs-card__evidence-header">
            <span className="cs-card__evidence-label">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M5 7l2 2 2-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Live Dashboard Evidence
            </span>
            <span className="cs-card__evidence-hint">Click to expand</span>
          </div>
          <div className="cs-card__screenshots">
            {cs.images.map((img, i) => (
              <div
                key={i}
                className="cs-card__screenshot-wrapper"
                onClick={() => setLightboxImg(img)}
                role="button"
                tabIndex={0}
                aria-label={`Expand screenshot: ${img.alt}`}
                onKeyDown={(e) => e.key === 'Enter' && setLightboxImg(img)}
              >
                <div className="cs-card__screenshot-frame">
                  <div className="cs-card__screenshot-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="cs-card__screenshot-img"
                    loading="lazy"
                  />
                  {img.caption && (
                    <div className="cs-card__screenshot-caption">
                      <span className="cs-card__screenshot-dot" aria-hidden="true" />
                      {img.caption}
                    </div>
                  )}
                </div>
                <div className="cs-card__screenshot-overlay" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
      
      {lightboxImg && (
        <Lightbox
          src={lightboxImg.src}
          alt={lightboxImg.alt}
          onClose={() => setLightboxImg(null)}
        />
      )}
    </>
  )
}

export default function PerformanceCaseStudies() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="perf-cs section" id="case-studies" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="perf-cs__header reveal">
          <span className="eyebrow">Performance Marketing</span>
          <h2 className="section-title">
            Verified Results<br />
            <span className="accent-text">Real Proof.</span>
          </h2>
          <p className="section-subtitle">
            Real dashboards. Real outcomes. Screenshots taken directly from Google Ads &amp; Meta Ads Manager. Nothing staged.
          </p>
        </div>

        {/* Case studies */}
        <div className="perf-cs__list">
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.id} cs={cs} />
          ))}
        </div>
      </div>
    </section>
  )
}
