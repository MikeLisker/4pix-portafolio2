export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #1E1E22',
      padding: 'clamp(48px,7vh,80px) clamp(20px,5vw,56px) 48px',
      maxWidth: '1320px',
      margin: '0 auto'
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '40px',
        alignItems: 'flex-start'
      }}>
        <div>
          <a href="#top" style={{
            fontFamily: "'Space Grotesk'",
            fontWeight: 700,
            fontSize: '1.6rem',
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
            }}></span>4PIX
          </a>
          <p style={{
            color: '#9A9AA2',
            margin: '16px 0 0',
            maxWidth: '34ch',
            fontSize: '0.95rem'
          }}>Diseño que hace que te elijan.</p>
        </div>

        <div style={{
          display: 'flex',
          gap: '48px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <span style={{
              fontFamily: 'monospace',
              fontSize: '0.74rem',
              color: '#9A9AA2',
              letterSpacing: '0.1em'
            }}>REDES</span>
            <a href="#" data-cursor style={{
              color: '#F5F3EE',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color .2s'
            }}>Instagram</a>
            <a href="#" data-cursor style={{
              color: '#F5F3EE',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color .2s'
            }}>Behance</a>
            <a href="#" data-cursor style={{
              color: '#F5F3EE',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color .2s'
            }}>LinkedIn</a>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <span style={{
              fontFamily: 'monospace',
              fontSize: '0.74rem',
              color: '#9A9AA2',
              letterSpacing: '0.1em'
            }}>CONTACTO</span>
            <a href="mailto:contacto@4pix.studio" data-cursor style={{
              color: '#F5F3EE',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color .2s'
            }}>contacto@4pix.studio</a>
            <a href="#contact" data-cursor style={{
              color: '#F5F3EE',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color .2s'
            }}>Hablemos →</a>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid #1E1E22',
        marginTop: '48px',
        paddingTop: '24px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '12px',
        color: '#9A9AA2',
        fontSize: '0.82rem'
      }}>
        <span>© 2024 4PIX Studio. Todos los derechos reservados.</span>
        <span style={{ fontFamily: 'monospace' }}>DISEÑADO PARA QUE TE ELIJAN</span>
      </div>
    </footer>
  )
}
