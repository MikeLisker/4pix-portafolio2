export default function Pricing() {
  return (
    <section id="pricing" style={{
      padding: 'clamp(70px,11vh,140px) clamp(20px,5vw,56px)',
      maxWidth: '1320px',
      margin: '0 auto'
    }}>
      <div data-reveal style={{
        opacity: 0,
        transform: 'translateY(28px)',
        transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1),transform .7s cubic-bezier(0.22,1,0.36,1)',
        marginBottom: '44px'
      }}>
        <span style={{
          fontFamily: 'monospace',
          fontSize: '0.8rem',
          color: '#D7FF3E',
          letterSpacing: '0.18em'
        }}>03 — PRECIOS</span>
        <h2 style={{
          fontFamily: "'Space Grotesk'",
          fontWeight: 700,
          fontSize: 'clamp(2rem,4vw,3.5rem)',
          letterSpacing: '-0.02em',
          margin: '14px 0 0'
        }}>Planes claros, sin sorpresas</h2>
      </div>

      <div id="pricing-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: '16px',
        alignItems: 'start'
      }}>
        {/* Esencial */}
        <div data-reveal style={{
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1) .05s,transform .7s cubic-bezier(0.22,1,0.36,1) .05s',
          border: '1px solid #1E1E22',
          borderRadius: '18px',
          padding: '34px',
          background: '#0E0E11'
        }}>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '0.78rem',
            color: '#9A9AA2',
            letterSpacing: '0.1em'
          }}>ESENCIAL</span>
          <div style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '2.6rem',
            fontWeight: 700,
            margin: '14px 0 4px'
          }}>490€</div>
          <p style={{
            color: '#9A9AA2',
            fontSize: '0.9rem',
            margin: '0 0 22px'
          }}>Para empezar con una base sólida.</p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '28px'
          }}>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Logo principal + variantes</span>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Paleta y tipografía</span>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Mini guía de uso</span>
          </div>
          <a href="#contact" data-cursor style={{
            display: 'block',
            textAlign: 'center',
            border: '1px solid #1E1E22',
            color: '#F5F3EE',
            textDecoration: 'none',
            fontWeight: 600,
            padding: '14px',
            borderRadius: '100px',
            transition: 'border-color .25s'
          }}>Empezar</a>
        </div>

        {/* Pro */}
        <div data-reveal style={{
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1) .12s,transform .7s cubic-bezier(0.22,1,0.36,1) .12s',
          border: '1px solid #D7FF3E',
          borderRadius: '18px',
          padding: '34px',
          background: 'linear-gradient(180deg,rgba(215,255,62,0.06),#0E0E11 40%)',
          position: 'relative'
        }}>
          <span style={{
            position: 'absolute',
            top: '-12px',
            left: '34px',
            background: '#D7FF3E',
            color: '#0B0B0D',
            fontFamily: 'monospace',
            fontSize: '0.72rem',
            fontWeight: 600,
            padding: '5px 12px',
            borderRadius: '100px',
            letterSpacing: '0.06em'
          }}>RECOMENDADO</span>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '0.78rem',
            color: '#D7FF3E',
            letterSpacing: '0.1em'
          }}>PRO</span>
          <div style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '2.6rem',
            fontWeight: 700,
            margin: '14px 0 4px'
          }}>1.490€</div>
          <p style={{
            color: '#9A9AA2',
            fontSize: '0.9rem',
            margin: '0 0 22px'
          }}>Identidad completa + presencia web.</p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '28px'
          }}>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Todo lo de Esencial</span>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Sistema de identidad completo</span>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Landing page diseñada</span>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Set de ilustraciones</span>
          </div>
          <a href="#contact" data-cursor data-magnetic style={{
            display: 'block',
            textAlign: 'center',
            background: '#D7FF3E',
            color: '#0B0B0D',
            textDecoration: 'none',
            fontWeight: 600,
            padding: '14px',
            borderRadius: '100px',
            transition: 'box-shadow .25s,transform .25s'
          }}>Elegir Pro</a>
        </div>

        {/* A medida */}
        <div data-reveal style={{
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1) .19s,transform .7s cubic-bezier(0.22,1,0.36,1) .19s',
          border: '1px solid #1E1E22',
          borderRadius: '18px',
          padding: '34px',
          background: '#0E0E11'
        }}>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '0.78rem',
            color: '#9A9AA2',
            letterSpacing: '0.1em'
          }}>A MEDIDA</span>
          <div style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '2.6rem',
            fontWeight: 700,
            margin: '14px 0 4px'
          }}>Hablemos</div>
          <p style={{
            color: '#9A9AA2',
            fontSize: '0.9rem',
            margin: '0 0 22px'
          }}>Proyectos grandes y productos digitales.</p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '28px'
          }}>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Producto web/app end-to-end</span>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Design system a medida</span>
            <span style={{
              color: '#F5F3EE',
              fontSize: '0.95rem',
              display: 'flex',
              gap: '10px'
            }}><span style={{ color: '#D7FF3E' }}>›</span>Acompañamiento continuo</span>
          </div>
          <a href="#contact" data-cursor style={{
            display: 'block',
            textAlign: 'center',
            border: '1px solid #1E1E22',
            color: '#F5F3EE',
            textDecoration: 'none',
            fontWeight: 600,
            padding: '14px',
            borderRadius: '100px',
            transition: 'border-color .25s'
          }}>Cotizar</a>
        </div>
      </div>
    </section>
  )
}
