import { useRef, useState, useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import './SocialMediaCaseStudies.css'

const socialCases = [
  {
    id: 'smu',
    brand: 'Samu Microgreens',
    handle: '@samu_microgreens',
    category: 'Health & Wellness · Instagram Growth',
    metrics: [
      { value: '39K+', label: 'Followers' },
      { value: '100K+', label: 'Reach' },
      { value: '50K+', label: 'Video Views' },
      { value: '898+', label: 'Posts' },
    ],
    contentFocus: [
      'Educational Reels',
      'Product Videos',
      'Microgreens Tips',
      'Founder-led Content',
      'Growing & Harvesting Videos',
    ],
    result: 'Consistent organic reach, stronger brand awareness, and an engaged Instagram audience built through high-value, founder-led content.',
    gradient: 'from-green',
    icon: '🌱',
    profileImage: '/assets/samu-icon.jpg',
    image: '/assets/samu-profile.png?v=4',
    instaLink: 'https://www.instagram.com/samu_microgreens/?hl=en',
  },
  {
    id: 'bmz',
    brand: 'Ben Motor Zone',
    handle: '@benmotorzone',
    category: 'Automotive · Instagram Marketing',
    metrics: [
      { value: '2.2K+', label: 'Followers' },
      { value: '380+', label: 'Posts' },
      { value: '50K+', label: 'Approx. Reach' },
      { value: '30K+', label: 'Approx. Video Views' },
    ],
    contentFocus: [
      'Royal Enfield Reels',
      'Product Showcases',
      'Bike Features',
      'Lifestyle Content',
      'Promotional Creatives',
      'Event Content',
    ],
    result: 'Built a stronger social presence with consistent, engaging content for a local Royal Enfield dealership — establishing brand identity in a competitive market.',
    gradient: 'from-orange',
    icon: '🏍️',
    profileImage: '/assets/ben-icon.jpg',
    image: '/assets/ben-profile.png?v=4',
    instaLink: 'https://www.instagram.com/benmotorzone/?hl=en',
  },
  {
    id: 'mut',
    brand: 'Moni Unfiltered Thoughts',
    handle: '@moni.unfilteredthoughts',
    category: 'Personal Brand · Content Growth',
    metrics: [
      { value: '3K+', label: 'Followers' },
      { value: '19', label: 'Posts' },
      { value: '50K+', label: 'Approx. Reach' },
      { value: '30K+', label: 'Approx. Video Views' },
    ],
    contentFocus: [
      'Personal Branding',
      'Talking-Head Reels',
      'Psychology & Relatable Content',
      'Trend-Based Reels',
      'Brand / Ad Content',
    ],
    result: 'Built a strong personal brand with high-engagement, relatable short-form content — reaching 50K+ people with just 19 posts.',
    gradient: 'from-purple',
    icon: '💬',
    profileImage: '/assets/moni-icon.jpg',
    image: '/assets/moni-profile.png?v=4',
    instaLink: 'https://www.instagram.com/moni.unfilteredthoughts/?hl=en',
  },
]

function SocialCard({ sc, index, onImageClick }) {
  const cardRef = useRef(null)
  useReveal(cardRef)

  return (
    <article 
      className={`social-card social-card--${sc.gradient} reveal reveal-bounce reveal-delay-${index + 1}`} 
      ref={cardRef}
      onClick={() => window.open(sc.instaLink, '_blank')}
      style={{ cursor: 'pointer' }}
    >
      {/* Top */}
      <div className="social-card__top">
        <div className="social-card__brand-row">
          <div className="social-card__icon" aria-hidden="true">
            {sc.profileImage ? (
              <img src={sc.profileImage} alt={sc.brand} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : sc.image ? (
              <img src={sc.image} alt={sc.brand} className="social-card__icon-pfp" />
            ) : (
              sc.icon
            )}
          </div>
          <div>
            <h3 className="social-card__brand">{sc.brand}</h3>
            <span className="social-card__handle">{sc.handle}</span>
          </div>
        </div>
        <span className="social-card__category">{sc.category}</span>
      </div>
      
      {/* YT Thumbnail size image */}
      {sc.image && (
        <div 
          className="social-card__thumbnail"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onImageClick(sc.image);
          }}
          style={{ cursor: 'pointer' }}
          role="button"
          tabIndex={0}
        >
          <img src={sc.image} alt={`${sc.brand} analytics`} loading="lazy" />
        </div>
      )}
      
      {/* Metrics */}
      <div className="social-card__metrics" role="list">
        {sc.metrics.map((m, i) => (
          <div key={i} className="social-card__metric" role="listitem">
            <span className="social-card__metric-val">{m.value}</span>
            <span className="social-card__metric-lbl">{m.label}</span>
          </div>
        ))}
      </div>
      
      {/* Content focus */}
      <div className="social-card__content-section">
        <p className="social-card__section-label">Content Focus</p>
        <div className="social-card__tags" role="list">
          {sc.contentFocus.map((tag, i) => (
            <span key={i} className="social-card__tag" role="listitem">{tag}</span>
          ))}
        </div>
      </div>
      
      {/* Result */}
      <div className="social-card__result">
        <p className="social-card__result-label">Result</p>
        <p className="social-card__result-text">{sc.result}</p>
      </div>
      
      {/* Engagement lines visual */}
      <div className="social-card__engagement" aria-hidden="true">
        {[0.6, 1, 0.75, 0.9, 0.55, 0.8, 0.7, 0.95, 0.65, 0.85, 0.5, 0.75].map((h, i) => (
          <div
            key={i}
            className="social-card__bar"
            style={{ height: `${h * 100}%`, animationDelay: `${i * 0.08}s` }}
          />
        ))}
      </div>
    </article>
  )
}

export default function SocialMediaCaseStudies() {
  const sectionRef = useRef(null)
  const [lightboxImg, setLightboxImg] = useState(null)
  useReveal(sectionRef)
  
  // Handle escape key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImg(null)
    }
    if (lightboxImg) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightboxImg])

  return (
    <section className="social-cs section" id="social-media" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="social-cs__header reveal">
          <span className="eyebrow">Social Media Marketing</span>
          <h2 className="section-title">
            Organic Growth &amp;<br />
            <span className="accent-text">Audience Building.</span>
          </h2>
          <p className="section-subtitle">
            Organic growth, content strategy and audience-building through consistent social media execution across different industries and brand voices.
          </p>
        </div>

        {/* Cards */}
        <div className="social-cs__grid">
          {socialCases.map((sc, index) => (
            <SocialCard key={sc.id} sc={sc} index={index} onImageClick={setLightboxImg} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="lightbox-overlay" onClick={() => setLightboxImg(null)}>
          <button 
            className="lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxImg(null);
            }}
            aria-label="Close image"
          >
            ×
          </button>
          <img 
            src={lightboxImg} 
            alt="Enlarged view" 
            className="lightbox-img" 
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
