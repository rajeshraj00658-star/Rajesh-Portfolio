import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import './Credentials.css'

const certifications = [
  {
    title: 'Digital Marketing Certification',
    issuer: 'Online Academy, Bangalore / DGM',
    type: 'Professional Certification',
    icon: '📜',
  },
  {
    title: 'Growth Marketing Certification',
    issuer: 'Growth School',
    type: 'Specialist Certification',
    icon: '🚀',
  },
  {
    title: 'Performance Marketing Certification',
    issuer: 'Performance Marketing Institute',
    type: 'Professional Certification',
    icon: '🎯',
  },
]

const education = [
  {
    degree: 'B.E. Civil Engineering',
    institution: 'Engineering College',
    note: 'Undergraduate Degree',
    icon: '🎓',
  },
]

export default function Credentials() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="credentials section" id="credentials" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="credentials__header reveal">
          <span className="eyebrow">Credentials on File</span>
          <h2 className="section-title">
            Certifications are<br />
            <span className="accent-text">verified learning.</span>
          </h2>
          <p className="section-subtitle">
            Formal training backed by real-world application across 30+ client accounts.
          </p>
        </div>

        <div className="credentials__grid">
          {/* Certifications */}
          <div className="credentials__col reveal reveal-delay-1">
            <p className="credentials__col-label">Certifications</p>
            <div className="credentials__cards">
              {certifications.map((cert, i) => (
                <div key={i} className="cred-card">
                  <div className="cred-card__left">
                    <div className="cred-card__icon" aria-hidden="true">{cert.icon}</div>
                    <div>
                      <h3 className="cred-card__title">{cert.title}</h3>
                      <p className="cred-card__issuer">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="cred-card__type">{cert.type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="credentials__col reveal reveal-delay-2">
            <p className="credentials__col-label">Education</p>
            <div className="credentials__cards">
              {education.map((edu, i) => (
                <div key={i} className="cred-card cred-card--edu">
                  <div className="cred-card__left">
                    <div className="cred-card__icon" aria-hidden="true">{edu.icon}</div>
                    <div>
                      <h3 className="cred-card__title">{edu.degree}</h3>
                      <p className="cred-card__issuer">{edu.institution}</p>
                    </div>
                  </div>
                  <span className="cred-card__type">{edu.note}</span>
                </div>
              ))}
              
              {/* Info card */}
              <div className="credentials__info-card">
                <div className="credentials__info-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M9 8v5M9 6.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </div>
                <p className="credentials__info-text">
                  Certifications represent structured learning. Results speak for themselves — see the verified case studies above.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
