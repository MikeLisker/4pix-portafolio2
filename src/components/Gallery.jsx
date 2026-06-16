import { useState } from 'react'

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')

  const cards = [
    { id: 1, cat: 'web', title: 'Plataforma Atlas', type: 'WEB · UX/UI', img: 'IMG 1920×1080' },
    { id: 2, cat: 'logo', title: 'Marca Vértigo', type: 'LOGO', img: 'IMG 1200×900' },
    { id: 3, cat: 'illu', title: 'Serie Nocturna', type: 'ILUSTRACIÓN', img: 'IMG 1200×1500' },
    { id: 4, cat: 'web', title: 'Comercio Lumen', type: 'WEB · UX/UI', img: 'IMG 1600×1000' },
    { id: 5, cat: 'logo', title: 'Identidad Kairós', type: 'LOGO', img: 'IMG 1200×900' },
    { id: 6, cat: 'illu', title: 'Cartel Eclipse', type: 'ILUSTRACIÓN', img: 'IMG 1200×900' }
  ]

  const filteredCards = activeFilter === 'all' ? cards : cards.filter(c => c.cat === activeFilter)

  return (
    <section id="work" style={{
      padding: 'clamp(70px,11vh,140px) clamp(20px,5vw,56px)',
      maxWidth: '1320px',
      margin: '0 auto'
    }}>
      <div data-reveal style={{
        opacity: 0,
        transform: 'translateY(28px)',
        transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1),transform .7s cubic-bezier(0.22,1,0.36,1)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: '24px',
        marginBottom: '44px'
      }}>
        <div>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            color: '#D7FF3E',
            letterSpacing: '0.18em'
          }}>01 — TRABAJO</span>
          <h2 style={{
            fontFamily: "'Space Grotesk'",
            fontWeight: 700,
            fontSize: 'clamp(2rem,4vw,3.5rem)',
            letterSpacing: '-0.02em',
            margin: '14px 0 0'
          }}>Casos seleccionados</h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {['all', 'logo', 'illu', 'web'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                background: activeFilter === cat ? '#D7FF3E' : 'transparent',
                color: activeFilter === cat ? '#0B0B0D' : '#9A9AA2',
                border: `1px solid ${activeFilter === cat ? '#D7FF3E' : '#1E1E22'}`,
                borderRadius: '100px',
                padding: '10px 20px',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all .2s'
              }}
            >
              {cat === 'all' ? 'Todos' : cat === 'logo' ? 'Logos' : cat === 'illu' ? 'Ilustraciones' : 'Web'}
            </button>
          ))}
        </div>
      </div>

      <div id="gallery-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12,1fr)',
        gridAutoRows: '200px',
        gap: '16px',
        gridAutoFlow: 'dense'
      }}>
        {filteredCards.map((card, idx) => {
          const gridCol = [7, 5, 5, 7, 6, 6][idx]
          const gridRow = [2, 1, 2, 1, 1, 1][idx]

          return (
            <a
              key={card.id}
              data-card={card.id}
              data-cat={card.cat}
              href="https://example.com"
              target="_blank"
              rel="noopener"
              data-cursor
              style={{
                gridColumn: `span ${gridCol}`,
                gridRow: `span ${gridRow}`,
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #1E1E22',
                textDecoration: 'none',
                display: 'block',
                background: '#0E0E11',
                transition: 'transform .4s cubic-bezier(0.22,1,0.36,1),border-color .3s',
                animation: 'heroIn .5s cubic-bezier(0.22,1,0.36,1) both'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.borderColor = '#3a3a40'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = '#1E1E22'
              }}
            >
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'repeating-linear-gradient(115deg,#121216 0 18px,#0E0E11 18px 36px)',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '30%',
                  background: 'linear-gradient(180deg,rgba(215,255,62,0.14),transparent)',
                  animation: 'scan 4.5s linear infinite'
                }}></div>
                <span style={{
                  position: 'absolute',
                  top: '14px',
                  left: '16px',
                  fontFamily: 'monospace',
                  fontSize: '0.72rem',
                  color: '#9A9AA2'
                }}>{card.img}</span>
              </div>

              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg,transparent 45%,rgba(11,11,13,0.92))'
              }}></div>

              <div style={{
                position: 'absolute',
                left: '22px',
                right: '22px',
                bottom: '20px'
              }}>
                <span style={{
                  display: 'inline-block',
                  fontFamily: 'monospace',
                  fontSize: '0.7rem',
                  color: '#0B0B0D',
                  background: '#D7FF3E',
                  padding: '4px 10px',
                  borderRadius: '100px',
                  letterSpacing: '0.08em'
                }}>{card.type}</span>
                <h3 style={{
                  fontFamily: "'Space Grotesk'",
                  fontWeight: 600,
                  fontSize: '1.5rem',
                  margin: '12px 0 2px',
                  color: '#F5F3EE'
                }}>{card.title}</h3>
                <span style={{
                  color: '#D7FF3E',
                  fontSize: '0.9rem',
                  fontWeight: 500
                }}>Ver proyecto →</span>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
