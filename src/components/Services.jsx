export default function Services() {
  return (
    <section id="services" style={{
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
        }}>02 — SERVICIOS</span>
        <h2 style={{
          fontFamily: "'Space Grotesk'",
          fontWeight: 700,
          fontSize: 'clamp(2rem,4vw,3.5rem)',
          letterSpacing: '-0.02em',
          margin: '14px 0 0',
          maxWidth: '18ch'
        }}>Tres formas de trabajar juntos</h2>
      </div>

      <div id="services-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: '16px'
      }}>
        <div data-reveal style={{
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1) .05s,transform .7s cubic-bezier(0.22,1,0.36,1) .05s',
          border: '1px solid #1E1E22',
          borderRadius: '18px',
          padding: '32px',
          background: '#0E0E11'
        }}>
          <span style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '2.4rem',
            fontWeight: 700,
            color: '#1E1E22'
          }}>01</span>
          <h3 style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '1.5rem',
            margin: '16px 0 12px'
          }}>Identidad &amp; Logos</h3>
          <p style={{
            color: '#9A9AA2',
            lineHeight: 1.65,
            fontSize: '0.98rem',
            margin: 0
          }}>Creamos identidades visuales únicas que representan la esencia de tu marca. Logos memorables y sistemas de identidad completos.</p>
        </div>

        <div data-reveal style={{
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1) .12s,transform .7s cubic-bezier(0.22,1,0.36,1) .12s',
          border: '1px solid #1E1E22',
          borderRadius: '18px',
          padding: '32px',
          background: '#0E0E11'
        }}>
          <span style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '2.4rem',
            fontWeight: 700,
            color: '#1E1E22'
          }}>02</span>
          <h3 style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '1.5rem',
            margin: '16px 0 12px'
          }}>Ilustración</h3>
          <p style={{
            color: '#9A9AA2',
            lineHeight: 1.65,
            fontSize: '0.98rem',
            margin: 0
          }}>Ilustraciones personalizadas que comunican y conectan. Desde editorial hasta campaigns, con el estilo que tu marca necesita.</p>
        </div>

        <div data-reveal style={{
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1) .19s,transform .7s cubic-bezier(0.22,1,0.36,1) .19s',
          border: '1px solid #1E1E22',
          borderRadius: '18px',
          padding: '32px',
          background: '#0E0E11'
        }}>
          <span style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '2.4rem',
            fontWeight: 700,
            color: '#1E1E22'
          }}>03</span>
          <h3 style={{
            fontFamily: "'Space Grotesk'",
            fontSize: '1.5rem',
            margin: '16px 0 12px'
          }}>Diseño Web UX/UI</h3>
          <p style={{
            color: '#9A9AA2',
            lineHeight: 1.65,
            fontSize: '0.98rem',
            margin: 0
          }}>Webs y aplicaciones que convierte. Diseño estratégico con UX/UI que piensa en el usuario y en los resultados de tu negocio.</p>
        </div>
      </div>
    </section>
  )
}
