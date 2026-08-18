import { useEffect } from 'react'

/**
 * useReveal — adds scroll-triggered reveal animation to all
 * elements with className "reveal" inside the given ref container.
 */
export function useReveal(containerRef) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Collect targets: the container itself (if it has reveal) + children
    const targets = [container, ...container.querySelectorAll('.reveal')]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [containerRef])
}
