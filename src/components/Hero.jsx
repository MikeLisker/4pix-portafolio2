import { useEffect, useRef } from 'react'

export default function Hero() {
  const parallaxRefs = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      parallaxRefs.current.forEach((el, i) => {
        if (!el) return
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.1
        const rect = el.getBoundingClientRect()
        const offset = -rect.top * speed
        el.style.transform = `translateY(${offset}px)`
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header id="top" style={{
      position: 'relative',
      padding: 'clamp(140px,18vh,200px) clamp(20px,5vw,56px) clamp(70px,10vh,120px)',
      maxWidth: '1320px',
      margin: '0 auto'
    }}>
      <div id="hero-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1.55fr 1fr',
        gap: '48px',
        alignItems: 'end'
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            border: '1px solid #1E1E22',
            borderRadius: '100px',
            padding: '7px 16px',
            marginBottom: '28px',
            animation: 'heroIn .6s cubic-bezier(0.22,1,0.36,1) both'
          }}>
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#D7FF3E',
              display: 'inline-block'
            }}></span>
            <span style={{
              fontSize: '0.82rem',
              color: '#9A9AA2',
              letterSpacing: '0.04em'
            }}>Estudio de diseño · Logos · Ilustración · Web</span>
          </div>

          <h1 style={{
            fontFamily: "'Space Grotesk'",
            fontWeight: 700,
            fontSize: 'clamp(2.5rem,7vw,6rem)',
            lineHeight: 0.96,
            letterSpacing: '-0.03em',
            margin: 0,
            textWrap: 'balance',
            animation: 'heroIn .7s cubic-bezier(0.22,1,0.36,1) .08s both'
          }}>
            Diseño que hace<br/>que <span style={{ color: '#D7FF3E' }}>te elijan.</span>
          </h1>

          <p style={{
            maxWidth: '46ch',
            color: '#9A9AA2',
            fontSize: 'clamp(1rem,1.3vw,1.18rem)',
            lineHeight: 1.6,
            margin: '28px 0 0',
            animation: 'heroIn .7s cubic-bezier(0.22,1,0.36,1) .16s both'
          }}>
            Identidad, ilustración y producto digital con criterio. Menos ruido, más decisiones. Hagamos que tu marca destaque.
          </p>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            marginTop: '38px',
            animation: 'heroIn .7s cubic-bezier(0.22,1,0.36,1) .24s both'
          }}>
            <a href="#contact" data-cursor data-magnetic style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: '#D7FF3E',
              color: '#0B0B0D',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              padding: '16px 30px',
              borderRadius: '100px',
              transition: 'transform .25s cubic-bezier(0.22,1,0.36,1),box-shadow .25s'
            }}>Trabajemos juntos <span style={{ fontFamily: "'Space Grotesk'" }}>→</span></a>
            <a href="#work" data-cursor style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'transparent',
              color: '#F5F3EE',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '1rem',
              padding: '16px 30px',
              border: '1px solid #1E1E22',
              borderRadius: '100px',
              transition: 'border-color .25s,color .25s'
            }}>Ver trabajo</a>
          </div>
        </div>

        <aside id="hero-aside" style={{
          position: 'relative',
          height: '340px'
        }}>
          <div data-parallax="0.06" ref={(el) => parallaxRefs.current[0] = el} style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: '240px',
            height: '240px',
            borderRadius: '50%',
            border: '1px solid #1E1E22',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              border: '1px dashed #1E1E22',
              animation: 'spinSlow 24s linear infinite',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{
                width: '14px',
                height: '14px',
                background: '#D7FF3E',
                borderRadius: '3px',
                transform: 'rotate(45deg)'
              }}></span>
            </div>
          </div>

          <div data-parallax="0.12" ref={(el) => parallaxRefs.current[1] = el} style={{
            position: 'absolute',
            right: '170px',
            top: '10px',
            fontFamily: "'Space Grotesk'",
            fontSize: '5.5rem',
            fontWeight: 700,
            color: '#16161A',
            lineHeight: 0.8,
            userSelect: 'none'
          }}>©</div>

          <div data-parallax="0.04" ref={(el) => parallaxRefs.current[2] = el} style={{
            position: 'absolute',
            left: 0,
            top: '90px',
            writingMode: 'vertical-rl',
            fontFamily: 'monospace',
            fontSize: '0.72rem',
            color: '#9A9AA2',
            letterSpacing: '0.25em'
          }}>EST. 2024 · MADE TO BE PICKED</div>
        </aside>
      </div>

      <div style={{
        marginTop: 'clamp(60px,9vh,110px)',
        borderTop: '1px solid #1E1E22',
        borderBottom: '1px solid #1E1E22',
        padding: '20px 0',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px 40px',
        alignItems: 'center',
        color: '#9A9AA2',
        fontFamily: 'monospace',
        fontSize: '0.8rem',
        letterSpacing: '0.12em'
      }}>
        <span>BRANDING</span><span style={{ color: '#D7FF3E' }}>/</span>
        <span>SISTEMAS DE IDENTIDAD</span><span style={{ color: '#D7FF3E' }}>/</span>
        <span>ILUSTRACIÓN EDITORIAL</span><span style={{ color: '#D7FF3E' }}>/</span>
        <span>UX / UI</span><span style={{ color: '#D7FF3E' }}>/</span>
        <span>MOTION</span>
      </div>
    </header>
  )
}
