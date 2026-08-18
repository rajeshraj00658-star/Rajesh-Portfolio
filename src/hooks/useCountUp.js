import { useState, useEffect } from 'react'

/**
 * useCountUp — triggers a CSS animation class when element enters viewport.
 * Also animates a number from 0 to endValue.
 */
export function useCountUp(ref, endValue, duration = 2000) {
  const [triggered, setTriggered] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, triggered])

  useEffect(() => {
    if (triggered && typeof endValue === 'number') {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        // easeOut Expo
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(ease * endValue));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(endValue);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [triggered, endValue, duration]);

  return { triggered, count }
}
