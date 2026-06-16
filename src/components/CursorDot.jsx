import { useEffect, useRef } from 'react'

export default function CursorDot() {
  const dotRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // Check if user has a fine pointer (mouse, not touch)
    const hasFinPointer = window.matchMedia('(pointer:fine)').matches
    if (!hasFinPointer) return

    let x = 0, y = 0, cx = 0, cy = 0, raf

    const loop = () => {
      cx += (x - cx) * 0.25
      cy += (y - cy) * 0.25
      dot.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(loop)
    }

    const handleMouseMove = (e) => {
      x = e.clientX
      y = e.clientY
      dot.style.opacity = '1'
    }

    const handleMouseOver = (e) => {
      const hit = e.target.closest('[data-cursor],a,button')
      if (hit) {
        dot.style.width = '34px'
        dot.style.height = '34px'
        dot.style.background = 'transparent'
        dot.style.border = '1.5px solid #D7FF3E'
      } else {
        dot.style.width = '8px'
        dot.style.height = '8px'
        dot.style.background = '#D7FF3E'
        dot.style.border = 'none'
      }
    }

    const handleMouseLeave = () => {
      dot.style.opacity = '0'
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseleave', handleMouseLeave)
    loop()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      id="cursor-dot"
      ref={dotRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: '#D7FF3E',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: 'translate(-50%,-50%)',
        transition: 'width .18s cubic-bezier(0.22,1,0.36,1),height .18s cubic-bezier(0.22,1,0.36,1),background .18s,opacity .2s',
        opacity: 0,
        mixBlendMode: 'difference'
      }}
    ></div>
  )
}
