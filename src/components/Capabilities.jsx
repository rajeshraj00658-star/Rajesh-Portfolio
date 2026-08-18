import { useState, useRef, useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import './Capabilities.css'

const capabilities = [
  {
    id: 'performance',
    category: 'Performance Marketing',
    description: 'Campaign architecture, spend management, and conversion optimization across paid channels.',
    skills: ['Meta Ads', 'Google Ads', 'Paid Social', 'Paid Search', 'Campaign Optimization', 'A/B Testing'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 16l5-5 4 4 7-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="19" cy="7" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    id: 'growth',
    category: 'Growth & Lead Generation',
    description: 'Full-funnel systems designed to attract, qualify, and convert high-intent prospects.',
    skills: ['Funnel Building', 'Qualified Lead Generation', 'Landing Page Optimization', 'CRO'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 3v4M7 5.5l2.8 2.8M15 5.5l-2.8 2.8M4 10h14M6 10l1.5 7h7L16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'content',
    category: 'Content & Social',
    description: 'Organic growth, content strategy, and audience-building through consistent execution.',
    skills: ['Social Media Marketing', 'Content Strategy', 'Content Creation', 'Copywriting'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 9h8M7 12h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 19l3-3H8l3 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'tools',
    category: 'Tools & Reporting',
    description: 'Platform expertise and reporting frameworks for data-informed decisions.',
    skills: ['Meta Ads Manager', 'Google Ads', 'Google Analytics', 'Excel'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="12" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="3" y="12" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="12" y="12" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
]

export default function Capabilities() {
  const [active, setActive] = useState('performance')
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      const scrollableDistance = rect.height - viewportHeight;
      if (scrollableDistance <= 0) return;
      
      let scrolled = -rect.top + (viewportHeight * 0.1); 
      let progress = scrolled / scrollableDistance;
      progress = Math.max(0, Math.min(progress, 0.999));
      
      const activeIndex = Math.floor(progress * capabilities.length);
      const newActive = capabilities[activeIndex]?.id;
      
      if (newActive && newActive !== active) {
        setActive(newActive);
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [active]);

  const handleTabClick = (index, id) => {
    setActive(id);
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const targetScroll = window.scrollY + rect.top + (index * (scrollableDistance / capabilities.length));
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  }

  const activeItem = capabilities.find(c => c.id === active)

  return (
    <section className="capabilities section" id="capabilities" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="capabilities__header reveal">
          <span className="eyebrow">What I Do</span>
          <h2 className="section-title">
            Capabilities &amp; <span className="accent-text">Expertise</span>
          </h2>
        </div>

        {/* Interactive Layout */}
        <div className="capabilities__body">
          {/* Tab list */}
          <nav className="capabilities__tabs" role="tablist" aria-label="Capability areas">
            {capabilities.map((cap, index) => (
              <button
                key={cap.id}
                role="tab"
                aria-selected={active === cap.id}
                aria-controls={`cap-panel-${cap.id}`}
                id={`cap-tab-${cap.id}`}
                className={`capabilities__tab ${active === cap.id ? 'capabilities__tab--active' : ''}`}
                onClick={() => handleTabClick(index, cap.id)}
              >
                <span className="capabilities__tab-icon">{cap.icon}</span>
                <span className="capabilities__tab-label">{cap.category}</span>
                <svg className="capabilities__tab-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </nav>

          {/* Panel */}
          <div
            className="capabilities__panel"
            role="tabpanel"
            id={`cap-panel-${active}`}
            aria-labelledby={`cap-tab-${active}`}
            key={active}
          >
            <div className="capabilities__panel-icon">{activeItem.icon}</div>
            <h3 className="capabilities__panel-title">{activeItem.category}</h3>
            <p className="capabilities__panel-desc">{activeItem.description}</p>
            
            <div className="capabilities__skills" role="list">
              {activeItem.skills.map((skill, i) => (
                <div
                  key={skill}
                  className="capabilities__skill"
                  role="listitem"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <span className="capabilities__skill-dot" />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
