import { useEffect, useRef, useState } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import './Hero.css'

function Typewriter({ text, speed = 50, delay = 300, loopDelay = 2000 }) {
  const [displayedText, setDisplayedText] = useState('')
  
  useEffect(() => {
    let i = 0
    let isDeleting = false
    let timer
    
    const tick = () => {
      if (!isDeleting) {
        if (i < text.length) {
          setDisplayedText(text.substring(0, i + 1))
          i++
          timer = setTimeout(tick, speed)
        } else {
          isDeleting = true
          timer = setTimeout(tick, loopDelay)
        }
      } else {
        if (i > 0) {
          setDisplayedText(text.substring(0, i - 1))
          i--
          timer = setTimeout(tick, speed / 2) // delete slightly faster
        } else {
          isDeleting = false
          timer = setTimeout(tick, delay)
        }
      }
    }
    
    timer = setTimeout(tick, delay)
    
    return () => clearTimeout(timer)
  }, [text, speed, delay, loopDelay])
  
  return (
    <span>
      {displayedText}
      <span className="hero__typewriter-cursor">|</span>
    </span>
  )
}


const metrics = [
  { value: 50, prefix: '₹', suffix: 'L+', label: 'Ad Spend Managed' },
  { value: 2, prefix: '₹', suffix: 'Cr+', label: 'Client Revenue' },
  { value: 30, prefix: '', suffix: '+', label: 'Client Accounts' },
  { value: 2, prefix: '', suffix: '+ Yrs', label: 'Experience' },
]

function HeroMetric({ m }) {
  const ref = useRef(null)
  const { count } = useCountUp(ref, m.value, 1500) // Slightly faster animation for hero

  return (
    <div className="hero__metric" role="listitem" ref={ref}>
      <span className="hero__metric-value">
        {m.prefix}{count}{m.suffix}
      </span>
      <span className="hero__metric-label">{m.label}</span>
    </div>
  )
}

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    
    let animFrame
    let time = 0
    
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    
    resize()
    window.addEventListener('resize', resize)
    
    // Funnel nodes
    const nodes = [
      { label: 'Traffic', y: 0.24 },
      { label: 'Leads', y: 0.40 },
      { label: 'Qualified', y: 0.56 },
      { label: 'Meetings', y: 0.72 },
    ]
    
    const draw = () => {
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      ctx.clearRect(0, 0, W, H)
      
      const cx = W * 0.5
      
      // Draw funnel background lines
      nodes.forEach((node, i) => {
        if (i === nodes.length - 1) return
        const nextNode = nodes[i + 1]
        const y1 = node.y * H
        const y2 = nextNode.y * H
        
        // Pulsing line
        const pulse = Math.sin(time * 0.02 + i * 0.8) * 0.5 + 0.5
        
        const grad = ctx.createLinearGradient(cx, y1, cx, y2)
        grad.addColorStop(0, `rgba(168, 230, 61, ${0.15 + pulse * 0.25})`)
        grad.addColorStop(0.5, `rgba(168, 230, 61, ${0.35 + pulse * 0.2})`)
        grad.addColorStop(1, `rgba(168, 230, 61, ${0.1 + pulse * 0.15})`)
        
        ctx.beginPath()
        ctx.moveTo(cx, y1 + 10)
        ctx.lineTo(cx, y2 - 10)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.5
        ctx.setLineDash([4, 6])
        ctx.lineDashOffset = -time * 0.3
        ctx.stroke()
        ctx.setLineDash([])
      })
      
      // Draw nodes
      nodes.forEach((node, i) => {
        const y = node.y * H
        const pulse = Math.sin(time * 0.02 + i * 0.8) * 0.5 + 0.5
        const isLast = i === nodes.length - 1
        
        // Outer glow
        const glowR = isLast ? 28 : 20
        const glowGrad = ctx.createRadialGradient(cx, y, 0, cx, y, glowR + 10)
        glowGrad.addColorStop(0, `rgba(168, 230, 61, ${isLast ? 0.4 : 0.15 + pulse * 0.1})`)
        glowGrad.addColorStop(1, 'rgba(168, 230, 61, 0)')
        ctx.beginPath()
        ctx.arc(cx, y, glowR + 10, 0, Math.PI * 2)
        ctx.fillStyle = glowGrad
        ctx.fill()
        
        // Node circle
        ctx.beginPath()
        ctx.arc(cx, y, 5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168, 230, 61, ${0.6 + pulse * 0.4})`
        ctx.fill()
        
        // Label
        ctx.font = '500 10px Plus Jakarta Sans, sans-serif'
        ctx.fillStyle = `rgba(168, 230, 61, ${0.6 + pulse * 0.3})`
        ctx.textAlign = 'center'
        ctx.fillText(node.label.toUpperCase(), cx, y - 14)
      })
      
      // Ambient glow at center
      const ambGrad = ctx.createRadialGradient(cx, H * 0.5, 0, cx, H * 0.5, H * 0.4)
      ambGrad.addColorStop(0, `rgba(168, 230, 61, ${0.03 + Math.sin(time * 0.01) * 0.01})`)
      ambGrad.addColorStop(1, 'rgba(168, 230, 61, 0)')
      ctx.beginPath()
      ctx.rect(0, 0, W, H)
      ctx.fillStyle = ambGrad
      ctx.fill()
      
      time++
      animFrame = requestAnimationFrame(draw)
    }
    
    draw()
    
    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero" aria-label="Hero section">
      <div className="section-grid-bg" aria-hidden="true" />
      {/* Ambient center glow */}
      <div className="hero__ambient" aria-hidden="true" />
      
      <div className="container hero__container">
        {/* Left: Content */}
        <div className="hero__content">
          <div className="hero__eyebrow" aria-label="Specializations">
            <span>GROWTH</span>
            <span className="hero__eyebrow-dot">•</span>
            <span>PERFORMANCE</span>
            <span className="hero__eyebrow-dot">•</span>
            <span>LEAD GENERATION</span>
          </div>
          
          <h1 className="hero__name">Rajesh T</h1>
          <p className="hero__title"><Typewriter text="Growth & Performance Marketer" /></p>
          
          <p className="hero__description">
            I build lead-generation engines for businesses that are done relying on referrals — turning Meta &amp; Google ad spend into a predictable pipeline of qualified leads, meetings, and sales.
          </p>
          
          <div className="hero__ctas">
            <a
              href="#case-studies"
              className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); handleScroll('#case-studies') }}
            >
              View Case Studies
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#contact"
              className="btn btn-outline"
              onClick={(e) => { e.preventDefault(); handleScroll('#contact') }}
            >
              Let's Work Together
            </a>
          </div>
          
          {/* Metrics */}
          <div className="hero__metrics" role="list" aria-label="Key metrics">
            {metrics.map((m, i) => (
              <HeroMetric key={i} m={m} />
            ))}
          </div>
        </div>
        
        {/* Right: Portrait */}
        <div className="hero__portrait-wrapper" aria-hidden="true">
          <div className="hero__portrait-glow" />
          <div className="hero__portrait-frame">
            <img
              src="/assets/rajesh-profile.jpeg"
              alt="Rajesh T — Growth & Performance Marketer"
              className="hero__portrait-img"
              loading="eager"
            />
          </div>
          <div className="hero__orbit-dot" />
          {/* Floating badge moved outside the frame */}
          <div className="hero__portrait-badge">
            <span className="hero__badge-dot" />
            <span>Available for Projects</span>
          </div>
          {/* Background funnel visual */}
          <canvas
            ref={canvasRef}
            className="hero__canvas"
            aria-hidden="true"
          />
        </div>
      </div>
      
      {/* Scroll indicator */}
      <button
        className="hero__scroll"
        onClick={() => handleScroll('#overview')}
        aria-label="Scroll to overview"
      >
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </button>
    </section>
  )
}
