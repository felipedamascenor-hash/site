import { useState, useEffect, useCallback } from 'react'
import EventModal from './EventModal'

const STATS = [
  { v: '500+', l: 'Empresários' },
  { v: '5',    l: 'Empresas'    },
  { v: '10+',  l: 'Anos'        },
]


/* ── helpers ── */
const Gold = ({ children }) => (
  <span style={{
    background: 'linear-gradient(135deg, #c9a84e, #e0c875)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  }}>
    {children}
  </span>
)

const GoldBold = ({ children }) => (
  <span style={{ color: '#c9a84e', fontWeight: 700 }}>{children}</span>
)

const Label = ({ children }) => (
  <p style={{
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.55rem',
    letterSpacing: '0.35em',
    textTransform: 'uppercase',
    color: '#f0ede6',
    marginBottom: '0.7rem',
  }}>
    {children}
  </p>
)

/* ════════════════════════════════════════
   HERO
════════════════════════════════════════ */
export default function Hero() {
  const [imgError, setImgError] = useState(false)
  const [modalSlug, setModalSlug] = useState(null)
  const [showQuiz, setShowQuiz] = useState(false)

  const openModal = useCallback((slug) => setModalSlug(slug), [])
  const closeModal = useCallback(() => setModalSlug(null), [])

  return (
    <section id="hero" className="hero-section">
      {modalSlug && <EventModal slug={modalSlug} onClose={closeModal} />}
      {showQuiz && <QuizModal onClose={() => setShowQuiz(false)} />}

      {/* grain texture overlay */}
      <div className="hero-grain" aria-hidden />
      {/* warm vignette */}
      <div className="hero-vignette" aria-hidden />
      {/* top warm glow */}
      <div className="hero-glow" aria-hidden />

      {/* ══ DESKTOP: 3-col grid ══ */}
      <div className="hero-desktop">
        <div className="hero-col hero-col-left">
          <LeftContent onOpenEvent={openModal} />
        </div>
        <div className="hero-photo-col">
          <PhotoBlock imgError={imgError} setImgError={setImgError} />
        </div>
        <div className="hero-col hero-col-right">
          <RightContent onOpenQuiz={() => setShowQuiz(true)} />
        </div>
      </div>

      {/* ══ MOBILE ══ */}
      <div className="hero-mobile">
        <div className="hero-mobile-photo">
          <PhotoBlock imgError={imgError} setImgError={setImgError} mobile />
        </div>
        <div className="hero-mobile-content">
          <LeftContent onOpenEvent={openModal} />
          <div style={{ height: '1px', background: '#2a2218', margin: '2rem 0' }} />
          <RightContent onOpenQuiz={() => setShowQuiz(true)} />
        </div>
      </div>

      {/* scroll cue */}
      <div className="hero-scroll-cue">
        <a href="#main-content" aria-label="Rolar para baixo">
          <div className="scroll-mouse">
            <div className="scroll-dot" />
          </div>
        </a>
      </div>
    </section>
  )
}

/* ── Photo block ── */
function PhotoBlock({ imgError, setImgError, mobile = false }) {
  return (
    <>
      {!imgError ? (
        <img
          src="/01%20felipe.jpg"
          alt="Felipe Damasceno"
          onError={() => setImgError(true)}
          className={mobile ? 'hero-img-mobile' : 'hero-img-desktop'}
        />
      ) : (
        <div className="hero-img-fallback">
          <span style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: mobile ? '5rem' : '7rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg,#c9a84e,#e0c875)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            opacity: 0.25,
          }}>FD</span>
        </div>
      )}

      {!mobile && <div className="hero-grad-left"  aria-hidden />}
      {!mobile && <div className="hero-grad-right" aria-hidden />}
      <div className="hero-grad-bottom" aria-hidden />

      {/* name overlay */}
      <div className={mobile ? 'hero-name-overlay hero-name-mobile' : 'hero-name-overlay'}>
        <p className="hero-name-label">MENTOR DE EMPRESÁRIOS</p>
        <h1 className="hero-name-title"><Gold>FELIPE DAMASCENO</Gold></h1>
        <div style={{
          width: '2.5rem', height: '1px',
          background: 'linear-gradient(90deg,transparent,#c9a84e,transparent)',
          margin: '0.5rem auto',
        }} />
        <p className="hero-name-tagline">
          Libertar empresários da operação exaustiva
        </p>
      </div>
    </>
  )
}

/* ── Left column ── */
function LeftContent({ onOpenEvent }) {
  const [agenda, setAgenda] = useState([])

  useEffect(() => {
    fetch('/api/agenda')
      .then(r => r.json())
      .then(setAgenda)
      .catch(() => setAgenda([]))
  }, [])

  return (
    <div className="hero-left-inner">
      {/* Bio */}
      <div>
        <Label>Quem é</Label>
        <h2 style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
          fontWeight: 700,
          lineHeight: 1.25,
          marginBottom: '0.8rem',
        }}>
          <span style={{ color: '#f0ede6' }}>FELIPE</span>{' '}
          <Gold>DAMASCENO</Gold>
        </h2>
        <div style={{ width: '2rem', height: '1px', background: '#c9a84e', marginBottom: '1rem' }} />
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.83rem',
          color: '#b0a090',
          lineHeight: 1.85,
        }}>
          Mentor de <GoldBold>empresários</GoldBold> e estrategista de negócios
          que transformou sua própria jornada de crise em um legado de
          liberdade e impacto. Criador e sócio de um ecossistema de soluções como a{' '}
          <GoldBold>XGrow</GoldBold>, <GoldBold>EventX</GoldBold>,{' '}
          <GoldBold>E3T</GoldBold>, <GoldBold>D360</GoldBold>,{' '}
          <GoldBold>Cácia</GoldBold>, <GoldBold>Zuke</GoldBold>,{' '}
          <GoldBold>Bora</GoldBold>, <GoldBold>Motor Viral</GoldBold>{' '}
          entre outras soluções para o mercado.
        </p>
      </div>

      {/* Agenda */}
      <div>
        <Label>Agenda Oficial</Label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {agenda.map(({ id, date, label, slug, external_url }) =>
            external_url ? (
              <a
                key={id}
                href={external_url}
                target="_blank"
                rel="noopener noreferrer"
                style={agendaItemStyle}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <span style={agendaDateStyle}>{date}</span>
                <span style={agendaDivider} />
                <span style={agendaLabelStyle}>{label}</span>
              </a>
            ) : (
              <button
                key={id}
                onClick={() => onOpenEvent(slug)}
                style={{ ...agendaItemStyle, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <span style={agendaDateStyle}>{date}</span>
                <span style={agendaDivider} />
                <span style={agendaLabelStyle}>{label}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="hero-stats">
        {STATS.map(({ v, l }) => (
          <div key={l}>
            <div style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '1.3rem',
              fontWeight: 700,
              color: '#c9a84e',
              lineHeight: 1,
            }}>{v}</div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.58rem',
              letterSpacing: '0.1em',
              color: '#6a5a48',
              textTransform: 'uppercase',
              marginTop: '0.3rem',
            }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Right column ── */
function RightContent({ onOpenQuiz }) {
  return (
    <div className="hero-right-inner">
      {/* Header */}
      <div>
        <Label>Metodologia Exclusiva</Label>
        <h2 style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
          fontWeight: 700,
          lineHeight: 1.25,
          color: '#f0ede6',
          marginBottom: '0.8rem',
        }}>
          SISTEMA <Gold>MILIONÁRIO</Gold>
        </h2>
        <div style={{ width: '2rem', height: '1px', background: '#c9a84e', marginBottom: '1rem' }} />
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.83rem',
          color: '#b0a090',
          lineHeight: 1.85,
        }}>
          Um sistema completo para escalar seu negócio sem depender da sua
          presença diária. Da estratégia à execução com resultados mensuráveis.
        </p>
      </div>

      {/* Imagem dos sistemas */}
      <div className="systems-image-wrapper">
        <img
          src="/sistemas.png"
          alt="Ecossistema de sistemas — XGrow, EventX, Cácia, Motor Viral, Bora, D360"
          className="systems-image"
        />
      </div>

      {/* Frase + CTA */}
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.82rem',
        color: '#b0a090',
        lineHeight: 1.6,
        textAlign: 'center',
        marginBottom: '1.2rem',
      }}>
        Descubra se o seu negócio tem um sistema milionário
      </p>
      <button
        onClick={onOpenQuiz}
        className="hero-cta"
        style={{ width: '100%' }}
      >
        Descobrir meu potencial milionário
      </button>
    </div>
  )
}

/* ── Quiz Modal ── */
function QuizModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        padding: '2rem 1rem',
        animation: 'quizIn 0.3s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '520px',
          maxHeight: '90vh',
          background: '#151210',
          border: '1px solid #2a2218',
          borderRadius: '1rem 1rem 0.5rem 0.5rem',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 -4px 40px rgba(0,0,0,0.5)',
          animation: 'quizSlideUp 0.35s ease',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.75rem 1.25rem',
          borderBottom: '1px solid #2a2218',
          flexShrink: 0,
        }}>
          <span style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#c9a84e',
          }}>
            Potencial Milionário
          </span>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#6a5a48',
              fontSize: '1.2rem',
              cursor: 'pointer',
              padding: '0.25rem 0.5rem',
            }}
          >
            &#10005;
          </button>
        </div>
        {/* Iframe */}
        <iframe
          src="https://metodo.devendermuito.com/f/ed65f187-0106-4fd5-a043-0cfb1849a3d2/f307d5c7-07c7-4e08-abfb-0814caf00207"
          style={{
            width: '100%',
            flex: 1,
            border: 'none',
            minHeight: '640px',
          }}
          title="Descubra seu potencial milionário"
        />
      </div>
    </div>
  )
}

const agendaItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  textDecoration: 'none',
  transition: 'opacity 0.2s',
}

const agendaDateStyle = {
  fontFamily: '"Playfair Display", serif',
  fontSize: '0.78rem',
  fontWeight: 700,
  color: '#c9a84e',
  minWidth: '2.8rem',
}

const agendaDivider = {
  width: '1.5rem',
  height: '1px',
  background: '#3a3028',
  flexShrink: 0,
}

const agendaLabelStyle = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.82rem',
  color: '#b0a090',
  textAlign: 'left',
}
