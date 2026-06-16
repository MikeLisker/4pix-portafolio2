import { useState } from 'react'

export default function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <>
      <nav id="nav" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '18px clamp(20px,5vw,56px)',
        backdropFilter: 'blur(14px)',
        background: 'rgba(11,11,13,0.55)',
        borderBottom: '1px solid #1E1E22'
      }}>
        <a href="#top" data-cursor style={{
          fontFamily: "'Space Grotesk'",
          fontWeight: 700,
          fontSize: '1.15rem',
          letterSpacing: '-0.02em',
          color: '#F5F3EE',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span style={{
            width: '11px',
            height: '11px',
            background: '#D7FF3E',
            borderRadius: '2px',
            display: 'inline-block',
            transform: 'rotate(45deg)'
          }}></span>
          4PIX
        </a>

        <div id="nav-links" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '36px'
        }}>
          <a href="#work" data-cursor style={{
            color: '#9A9AA2',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: 500,
            transition: 'color .2s'
          }}>Trabajo</a>
          <a href="#services" data-cursor style={{
            color: '#9A9AA2',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: 500,
            transition: 'color .2s'
          }}>Servicios</a>
          <a href="#pricing" data-cursor style={{
            color: '#9A9AA2',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: 500,
            transition: 'color .2s'
          }}>Precios</a>
          <a href="#contact" data-cursor style={{
            color: '#9A9AA2',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: 500,
            transition: 'color .2s'
          }}>Contacto</a>
        </div>

        <a id="nav-cta" href="#contact" data-cursor data-magnetic style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: '#D7FF3E',
          color: '#0B0B0D',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '0.92rem',
          padding: '11px 22px',
          borderRadius: '100px',
          transition: 'transform .25s cubic-bezier(0.22,1,0.36,1),box-shadow .25s'
        }}>Hablemos</a>

        <button id="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú" style={{
          display: 'none',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '5px',
          width: '44px',
          height: '44px',
          background: 'transparent',
          border: '1px solid #1E1E22',
          borderRadius: '10px',
          cursor: 'pointer',
          padding: 0,
          alignItems: 'center'
        }}>
          <span style={{ width: '18px', height: '2px', background: '#F5F3EE', display: 'block' }}></span>
          <span style={{ width: '18px', height: '2px', background: '#F5F3EE', display: 'block' }}></span>
        </button>
      </nav>

      {menuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 300,
          background: '#0B0B0D',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px clamp(20px,5vw,56px)',
          animation: 'heroIn .35s cubic-bezier(0.22,1,0.36,1) both'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span style={{
              fontFamily: "'Space Grotesk'",
              fontWeight: 700,
              fontSize: '1.15rem'
            }}>4PIX</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Cerrar menú" style={{
              width: '44px',
              height: '44px',
              background: 'transparent',
              border: '1px solid #1E1E22',
              borderRadius: '10px',
              color: '#F5F3EE',
              fontSize: '1.4rem',
              cursor: 'pointer'
            }}>×</button>
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            marginTop: '48px'
          }}>
            <a href="#work" onClick={() => setMenuOpen(false)} style={{
              fontFamily: "'Space Grotesk'",
              fontSize: '2.4rem',
              fontWeight: 600,
              color: '#F5F3EE',
              textDecoration: 'none',
              padding: '10px 0',
              borderBottom: '1px solid #1E1E22'
            }}>Trabajo</a>
            <a href="#services" onClick={() => setMenuOpen(false)} style={{
              fontFamily: "'Space Grotesk'",
              fontSize: '2.4rem',
              fontWeight: 600,
              color: '#F5F3EE',
              textDecoration: 'none',
              padding: '10px 0',
              borderBottom: '1px solid #1E1E22'
            }}>Servicios</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)} style={{
              fontFamily: "'Space Grotesk'",
              fontSize: '2.4rem',
              fontWeight: 600,
              color: '#F5F3EE',
              textDecoration: 'none',
              padding: '10px 0',
              borderBottom: '1px solid #1E1E22'
            }}>Precios</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} style={{
              fontFamily: "'Space Grotesk'",
              fontSize: '2.4rem',
              fontWeight: 600,
              color: '#F5F3EE',
              textDecoration: 'none',
              padding: '10px 0',
              borderBottom: '1px solid #1E1E22'
            }}>Contacto</a>
          </div>
          <a href="#contact" onClick={() => setMenuOpen(false)} style={{
            marginTop: 'auto',
            textAlign: 'center',
            background: '#D7FF3E',
            color: '#0B0B0D',
            textDecoration: 'none',
            fontWeight: 600,
            padding: '16px',
            borderRadius: '100px'
          }}>Hablemos</a>
        </div>
      )}
    </>
  )
}
