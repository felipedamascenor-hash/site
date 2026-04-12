import { useState, useEffect } from 'react'
import Logo from './Logo'

export default function EventModal({ slug, onClose }) {
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    fetch(`/api/agenda/${slug}`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setEvent(data); setLoading(false) })
      .catch(() => { setError(true); setLoading(false) })
    return () => { document.body.style.overflow = '' }
  }, [slug])

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#0c0a07',
        overflowY: 'auto',
        animation: 'modalIn 0.3s ease',
      }}
    >
      {/* Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        backgroundColor: 'rgba(12, 10, 7, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #2a2218',
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '0.75rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Logo size={28} />
            <span style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '0.85rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #c9a84e, #e0c875)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              FELIPE DAMASCENO
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid #2a2218',
              borderRadius: '0.4rem',
              color: '#b0a090',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.78rem',
              padding: '0.4rem 1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            &larr; Voltar
          </button>
        </div>
      </header>

      {/* Loading */}
      {loading && (
        <div style={centerStyle}>
          <p style={{ color: '#6a5a48', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>Carregando...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={centerStyle}>
          <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', color: '#c9a84e', marginBottom: '0.5rem' }}>
            Evento não encontrado
          </p>
          <button onClick={onClose} style={{ color: '#6a5a48', background: 'none', border: 'none', fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', cursor: 'pointer' }}>
            &larr; Voltar ao site
          </button>
        </div>
      )}

      {/* Content */}
      {event && (
        <>
          {/* Hero banner */}
          <div style={{
            position: 'relative',
            padding: '4rem 1.5rem 3rem',
            textAlign: 'center',
            background: 'radial-gradient(ellipse at 50% 0%, rgba(201,168,78,0.08) 0%, transparent 70%)',
          }}>
            <div style={{
              width: '3rem',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #c9a84e, transparent)',
              margin: '0 auto 1.5rem',
            }} />

            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: '#6a5a48',
              marginBottom: '1rem',
            }}>
              Agenda Oficial
            </p>

            <h1 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(1.8rem, 5vw, 3rem)',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #c9a84e, #e0c875)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: 1.15,
              marginBottom: '1.5rem',
            }}>
              {event.label}
            </h1>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.75rem',
              marginBottom: '0.5rem',
            }}>
              <MetaPill icon="&#128197;" text={event.date} />
              {event.time && <MetaPill icon="&#128336;" text={event.time} />}
              {event.location && <MetaPill icon="&#128205;" text={event.location} />}
            </div>
          </div>

          {/* Banner horizontal */}
          {event.image && (
            <div style={{
              maxWidth: '900px',
              margin: '0 auto',
              padding: '0 1.5rem',
            }}>
              <div style={{
                borderRadius: '0.75rem',
                overflow: 'hidden',
                border: '1px solid #2a2218',
              }}>
                <img
                  src={event.image}
                  alt={event.label}
                  style={{
                    width: '100%',
                    display: 'block',
                    objectFit: 'cover',
                    maxHeight: '320px',
                  }}
                />
              </div>
            </div>
          )}

          <div style={{
            maxWidth: '700px',
            margin: '0 auto',
            padding: '2.5rem 1.5rem 4rem',
          }}>
            {event.description && (
              <div style={{
                background: '#151210',
                border: '1px solid #2a2218',
                borderRadius: '0.75rem',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: '#6a5a48',
                  marginBottom: '1rem',
                }}>
                  Sobre o evento
                </p>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.95rem',
                  color: '#b0a090',
                  lineHeight: 1.9,
                  whiteSpace: 'pre-wrap',
                }}>
                  {event.description}
                </div>
              </div>
            )}

            <div style={{
              background: '#151210',
              border: '1px solid #2a2218',
              borderRadius: '0.75rem',
              padding: '2rem',
              marginBottom: '2rem',
            }}>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.65rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#6a5a48',
                marginBottom: '1.25rem',
              }}>
                Detalhes
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <DetailRow label="Data" value={event.date} />
                {event.time && <DetailRow label="Horário" value={event.time} />}
                {event.location && <DetailRow label="Local" value={event.location} />}
              </div>
            </div>

            {/* CTA button */}
            {event.cta_link && (
              <a
                href={event.cta_link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  padding: '1.1rem 2.5rem',
                  background: 'linear-gradient(135deg, #c9a84e, #a8872e)',
                  color: '#0c0a07',
                  borderRadius: '0.6rem',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  marginBottom: '1.5rem',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  boxShadow: '0 0 20px rgba(201,168,78,0.15)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 4px 30px rgba(201,168,78,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(201,168,78,0.15)'
                }}
              >
                {event.cta_text || 'Quero participar'} &rarr;
              </a>
            )}

            <div style={{ textAlign: 'center', paddingTop: '1rem' }}>
              <button
                onClick={onClose}
                style={{
                  background: 'none',
                  border: 'none',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.78rem',
                  color: '#6a5a48',
                  cursor: 'pointer',
                }}
              >
                &larr; Voltar ao site
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function MetaPill({ icon, text }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.4rem',
      padding: '0.4rem 0.9rem',
      background: '#151210',
      border: '1px solid #2a2218',
      borderRadius: '2rem',
      fontFamily: 'Inter, sans-serif',
      fontSize: '0.8rem',
      color: '#b0a090',
    }}>
      <span dangerouslySetInnerHTML={{ __html: icon }} />
      {text}
    </span>
  )
}

function DetailRow({ label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <span style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.7rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: '#6a5a48',
        minWidth: '4.5rem',
      }}>
        {label}
      </span>
      <span style={{ width: '1.5rem', height: '1px', background: '#2a2218', flexShrink: 0 }} />
      <span style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.9rem',
        color: '#f0ede6',
      }}>
        {value}
      </span>
    </div>
  )
}

const centerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '50vh',
  padding: '2rem',
  textAlign: 'center',
}
