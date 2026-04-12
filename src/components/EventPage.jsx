import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Logo from './Logo'

export default function EventPage() {
  const { slug } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`/api/agenda/${slug}`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setEvent(data); setLoading(false) })
      .catch(() => { setError(true); setLoading(false) })
  }, [slug])

  if (loading) return (
    <div style={pageStyle}>
      <p style={{ color: '#6a5a48', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>Carregando...</p>
    </div>
  )

  if (error || !event) return (
    <div style={pageStyle}>
      <div style={{ textAlign: 'center' }}>
        <p style={{
          fontFamily: '"Playfair Display", serif',
          fontSize: '1.5rem',
          color: '#c9a84e',
          marginBottom: '0.5rem',
        }}>
          Evento não encontrado
        </p>
        <p style={{ color: '#6a5a48', fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          Este evento pode ter sido removido ou o link está incorreto.
        </p>
        <Link to="/" style={backLinkStyle}>&larr; Voltar ao site</Link>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0c0a07' }}>
      {/* Header bar */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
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
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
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
          </Link>
          <Link to="/" style={backLinkStyle}>&larr; Voltar</Link>
        </div>
      </header>

      {/* Hero banner */}
      <div style={{
        position: 'relative',
        padding: '4rem 1.5rem 3rem',
        textAlign: 'center',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(201,168,78,0.08) 0%, transparent 70%)',
      }}>
        {/* Decorative line */}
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

        {/* Meta info pills */}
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
              style={{ width: '100%', display: 'block', objectFit: 'cover', maxHeight: '320px' }}
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{
        maxWidth: '700px',
        margin: '0 auto',
        padding: '2.5rem 1.5rem 4rem',
      }}>
        {/* Description */}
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

        {/* Details card */}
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

        {/* CTA */}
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
              boxShadow: '0 0 20px rgba(201,168,78,0.15)',
            }}
          >
            {event.cta_text || 'Quero participar'} &rarr;
          </a>
        )}

        {/* Back link */}
        <div style={{ textAlign: 'center', paddingTop: '1rem' }}>
          <Link to="/" style={backLinkStyle}>&larr; Voltar ao site</Link>
        </div>
      </div>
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

const pageStyle = {
  minHeight: '100vh',
  backgroundColor: '#0c0a07',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem',
}

const backLinkStyle = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.78rem',
  color: '#6a5a48',
  textDecoration: 'none',
}
