import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'logo',
    message: ''
  })
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {
      name: !formData.name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email),
      message: !formData.message.trim()
    }

    setErrors(newErrors)

    if (!newErrors.name && !newErrors.email && !newErrors.message) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', type: 'logo', message: '' })
      }, 3000)
    }
  }

  return (
    <section id="contact" style={{
      padding: 'clamp(70px,11vh,140px) clamp(20px,5vw,56px)',
      maxWidth: '1320px',
      margin: '0 auto'
    }}>
      <div id="contact-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.1fr',
        gap: 'clamp(40px,6vw,90px)',
        alignItems: 'start'
      }}>
        <div data-reveal style={{
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1),transform .7s cubic-bezier(0.22,1,0.36,1)'
        }}>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            color: '#D7FF3E',
            letterSpacing: '0.18em'
          }}>05 — CONTACTO</span>
          <h2 style={{
            fontFamily: "'Space Grotesk'",
            fontWeight: 700,
            fontSize: 'clamp(2rem,4.5vw,3.8rem)',
            letterSpacing: '-0.03em',
            margin: '14px 0 20px',
            lineHeight: 1
          }}>Cuéntanos tu<br/>proyecto.</h2>
          <p style={{
            color: '#9A9AA2',
            fontSize: '1.05rem',
            lineHeight: 1.65,
            maxWidth: '38ch'
          }}>Respondemos en menos de 24h. Sin formularios eternos: lo justo para entender qué necesitas y empezar.</p>
          <a href="mailto:contacto@4pix.studio" data-cursor style={{
            display: 'inline-block',
            marginTop: '28px',
            fontFamily: "'Space Grotesk'",
            fontSize: '1.3rem',
            color: '#F5F3EE',
            textDecoration: 'none',
            borderBottom: '2px solid #D7FF3E',
            paddingBottom: '4px'
          }}>contacto@4pix.studio</a>
        </div>

        {submitted ? (
          <div data-reveal style={{
            opacity: 0,
            transform: 'translateY(28px)',
            transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1),transform .7s cubic-bezier(0.22,1,0.36,1)',
            border: '1px solid #D7FF3E',
            borderRadius: '18px',
            padding: '48px 38px',
            background: 'linear-gradient(180deg,rgba(215,255,62,0.06),#0E0E11 50%)',
            textAlign: 'center',
            minHeight: '300px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#D7FF3E',
              color: '#0B0B0D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.6rem',
              fontWeight: 700,
              marginBottom: '20px'
            }}>✓</div>
            <h3 style={{
              fontFamily: "'Space Grotesk'",
              fontSize: '1.8rem',
              margin: '0 0 10px'
            }}>¡Mensaje enviado!</h3>
            <p style={{
              color: '#9A9AA2',
              margin: 0,
              maxWidth: '36ch'
            }}>Gracias. Te escribimos en menos de 24 horas para hablar de tu proyecto.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate data-reveal style={{
            opacity: 0,
            transform: 'translateY(28px)',
            transition: 'opacity .7s cubic-bezier(0.22,1,0.36,1),transform .7s cubic-bezier(0.22,1,0.36,1)',
            border: '1px solid #1E1E22',
            borderRadius: '18px',
            padding: 'clamp(24px,4vw,40px)',
            background: '#0E0E11',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="f-name" style={{
                fontSize: '0.85rem',
                color: '#9A9AA2',
                fontWeight: 500
              }}>Nombre</label>
              <input
                id="f-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                style={{
                  background: '#0B0B0D',
                  border: '1px solid #1E1E22',
                  borderRadius: '10px',
                  padding: '14px 16px',
                  color: '#F5F3EE',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  outline: 'none',
                  transition: 'border-color .2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#D7FF3E'}
                onBlur={(e) => e.target.style.borderColor = '#1E1E22'}
              />
              {errors.name && <span style={{ color: '#D7FF3E', fontSize: '0.82rem' }}>Escribe tu nombre.</span>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="f-email" style={{
                fontSize: '0.85rem',
                color: '#9A9AA2',
                fontWeight: 500
              }}>Email</label>
              <input
                id="f-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tucorreo@email.com"
                style={{
                  background: '#0B0B0D',
                  border: '1px solid #1E1E22',
                  borderRadius: '10px',
                  padding: '14px 16px',
                  color: '#F5F3EE',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  outline: 'none',
                  transition: 'border-color .2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#D7FF3E'}
                onBlur={(e) => e.target.style.borderColor = '#1E1E22'}
              />
              {errors.email && <span style={{ color: '#D7FF3E', fontSize: '0.82rem' }}>Introduce un email válido.</span>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="f-type" style={{
                fontSize: '0.85rem',
                color: '#9A9AA2',
                fontWeight: 500
              }}>Tipo de proyecto</label>
              <select
                id="f-type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                style={{
                  background: '#0B0B0D',
                  border: '1px solid #1E1E22',
                  borderRadius: '10px',
                  padding: '14px 16px',
                  color: '#F5F3EE',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  outline: 'none',
                  transition: 'border-color .2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#D7FF3E'}
                onBlur={(e) => e.target.style.borderColor = '#1E1E22'}
              >
                <option value="logo">Logo / Identidad</option>
                <option value="illu">Ilustración</option>
                <option value="web">Diseño Web UX/UI</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="f-msg" style={{
                fontSize: '0.85rem',
                color: '#9A9AA2',
                fontWeight: 500
              }}>Mensaje</label>
              <textarea
                id="f-msg"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Cuéntanos brevemente qué necesitas…"
                style={{
                  background: '#0B0B0D',
                  border: '1px solid #1E1E22',
                  borderRadius: '10px',
                  padding: '14px 16px',
                  color: '#F5F3EE',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'border-color .2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#D7FF3E'}
                onBlur={(e) => e.target.style.borderColor = '#1E1E22'}
              ></textarea>
              {errors.message && <span style={{ color: '#D7FF3E', fontSize: '0.82rem' }}>Escribe un mensaje.</span>}
            </div>

            <button
              type="submit"
              data-cursor
              data-magnetic
              style={{
                background: '#D7FF3E',
                color: '#0B0B0D',
                border: 'none',
                borderRadius: '100px',
                padding: '16px',
                fontWeight: 600,
                fontSize: '1rem',
                fontFamily: 'inherit',
                cursor: 'pointer',
                transition: 'box-shadow .25s,transform .25s'
              }}
            >Enviar mensaje →</button>
          </form>
        )}
      </div>
    </section>
  )
}
