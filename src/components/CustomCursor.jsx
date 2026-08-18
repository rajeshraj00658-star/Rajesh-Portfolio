import { useEffect, useState, useRef } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false)
  const cursorDotRef = useRef(null)
  const cursorRingRef = useRef(null)
  
  const mousePos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const ringPos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  
  useEffect(() => {
    let animFrame;
    
    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
      }
      
      const target = document.elementFromPoint(e.clientX, e.clientY)
      if (target) {
        const style = window.getComputedStyle(target)
        setIsPointer(
          style.cursor === 'pointer' || 
          target.tagName.toLowerCase() === 'a' ||
          target.tagName.toLowerCase() === 'button'
        )
      }
    }

    const render = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;
      
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(calc(${ringPos.current.x}px - 50%), calc(${ringPos.current.y}px - 50%), 0)`;
      }
      
      animFrame = requestAnimationFrame(render);
    }
    
    window.addEventListener('mousemove', onMouseMove)
    animFrame = requestAnimationFrame(render);
    
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animFrame);
    }
  }, [])
  
  return (
    <>
      <div ref={cursorDotRef} className="custom-cursor-dot" />
      <div 
        ref={cursorRingRef} 
        className={`custom-cursor-ring ${isPointer ? 'custom-cursor-ring--pointer' : ''}`} 
      />
    </>
  )
}
