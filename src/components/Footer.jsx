import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  const handleNavClick = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__top-border" aria-hidden="true" />
      <div className="container">
        <div className="footer__inner">
          {/* Brand */}
          <div className="footer__brand">
            <a
              href="#"
              className="footer__logo"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            >
              RAJESH T
            </a>
            <p className="footer__tagline">Growth &amp; Performance Marketer</p>
            <p className="footer__location">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M6 1C4.067 1 2.5 2.567 2.5 4.5c0 2.657 3.5 6.5 3.5 6.5s3.5-3.843 3.5-6.5C9.5 2.567 7.933 1 6 1zm0 5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="currentColor"/>
              </svg>
              Vellore, Tamil Nadu
            </p>
          </div>

          {/* Contact */}
          <div className="footer__contact">
            <p className="footer__col-label">Contact</p>
            <ul className="footer__links" role="list">
              <li>
                <a href="mailto:rajesh@example.com" className="footer__link">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.1"/>
                    <path d="M1.5 4.5l5.5 4 5.5-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                  Email
                </a>
              </li>
              <li>
                <a href="https://wa.me/91XXXXXXXXXX" className="footer__link" target="_blank" rel="noopener noreferrer">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M7 1.167a5.833 5.833 0 00-5.047 8.75L1.167 12.833l2.975-.786A5.833 5.833 0 107 1.167z" stroke="currentColor" strokeWidth="1.1"/>
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/rajesh-t" className="footer__link" target="_blank" rel="noopener noreferrer">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="11" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.1"/>
                    <path d="M5 6.5v4M5 5v.01M7.5 10.5V8a1 1 0 012 0v2.5M7.5 8v2.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Nav */}
          <div className="footer__nav">
            <p className="footer__col-label">Navigation</p>
            <ul className="footer__links" role="list">
              {[
                { label: 'Overview', href: '#overview' },
                { label: 'Experience', href: '#experience' },
                { label: 'Results', href: '#results' },
                { label: 'Case Studies', href: '#case-studies' },
                { label: 'Social Media', href: '#social-media' },
                { label: 'Credentials', href: '#credentials' },
              ].map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="footer__link"
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Rajesh T. Growth &amp; Performance Marketer. Vellore, Tamil Nadu.
          </p>
          <p className="footer__made">
            Built for results.
          </p>
        </div>
      </div>
    </footer>
  )
}
