export default function Testimonials() {
  const testimonials = [
    {
      text: 'Entendieron la marca en la primera reunión. El resultado nos puso por delante.',
      author: 'Ana Ruiz',
      company: 'Fundadora, Vértigo'
    },
    {
      text: 'Rápidos, precisos y con criterio. La web convierte mucho mejor que la anterior.',
      author: 'Marc Solé',
      company: 'CEO, Lumen'
    },
    {
      text: 'Las ilustraciones le dieron una voz propia al producto. Diferencia real.',
      author: 'Lía Méndez',
      company: 'Producto, Kairós'
    }
  ]

  return (
    <section style={{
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
        }}>04 — CONFÍAN</span>
        <h2 style={{
          fontFamily: "'Space Grotesk'",
          fontWeight: 700,
          fontSize: 'clamp(2rem,4vw,3.5rem)',
          letterSpacing: '-0.02em',
          margin: '14px 0 0'
        }}>Lo que dicen</h2>
      </div>

      <div id="testi-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: '16px'
      }}>
        {testimonials.map((testi, idx) => (
          <figure
            key={idx}
            data-reveal
            style={{
              opacity: 0,
              transform: 'translateY(28px)',
              transition: `opacity .7s cubic-bezier(0.22,1,0.36,1) ${.05 + idx * .07}s,transform .7s cubic-bezier(0.22,1,0.36,1) ${.05 + idx * .07}s`,
              border: '1px solid #1E1E22',
              borderRadius: '18px',
              padding: '32px',
              margin: 0,
              background: '#0E0E11'
            }}
          >
            <span style={{
              fontFamily: "'Space Grotesk'",
              fontSize: '3rem',
              color: '#D7FF3E',
              lineHeight: 0.5,
              display: 'block',
              height: '24px'
            }}>"</span>
            <blockquote style={{
              margin: 0,
              color: '#F5F3EE',
              fontSize: '1.05rem',
              lineHeight: 1.6
            }}>{testi.text}</blockquote>
            <figcaption style={{
              marginTop: '24px',
              color: '#9A9AA2',
              fontSize: '0.9rem'
            }}>{testi.author} · {testi.company}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
