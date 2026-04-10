import { useState } from 'react'
import Logo from './Logo'

const AGENDA_EVENTS = [
  { date: '12/04', event: 'Aula Zoom' },
  { date: '15/04', event: 'Imersão VND' },
  { date: '23/04', event: 'Mentoria Israel' },
]

/* ─── Profile Image with fallback ─── */
function ProfileImage() {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="profile-img-wrapper animate-pulse-gold">
      {!imgError ? (
        <img
          src="/profile.jpg"
          alt="Felipe Damasceno"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="profile-fallback">FD</div>
      )}
    </div>
  )
}

/* ─── Phone Mockup (CSS only) ─── */
function PhoneMockup() {
  return (
    <div className="flex justify-center items-center py-4">
      <div className="phone-frame">
        <div className="phone-screen">
          <Logo size={32} />
          <div
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: '0.7rem',
              fontWeight: 700,
              color: '#c4a862',
              textAlign: 'center',
              letterSpacing: '0.05em',
              lineHeight: 1.4,
              padding: '0 8px',
            }}
          >
            Sistema
            <br />
            Milionário
          </div>
          <div
            style={{
              width: '40px',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #c4a862, transparent)',
            }}
          />
          <div
            style={{
              fontSize: '0.55rem',
              color: '#7a7268',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            XGrow • D360
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Left Column: Bio Card ─── */
function BioCard() {
  return (
    <div className="card-dark p-6 flex flex-col gap-5 h-full">
      {/* Header */}
      <div>
        <p className="section-label mb-2">Sobre o Mentor</p>
        <h2
          className="font-brand font-bold text-cream leading-tight"
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: '1.1rem',
            color: '#f0ede6',
          }}
        >
          QUEM É<br />
          <span
            style={{
              background: 'linear-gradient(135deg, #c4a862, #d4bc80)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            FELIPE DAMASCENO
          </span>
        </h2>
        <div className="gold-divider mt-3" />
      </div>

      {/* Bio Text */}
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.83rem',
          color: '#7a7268',
          lineHeight: 1.75,
        }}
      >
        Mentor de empresários e estrategista de negócios que transformou sua
        própria jornada de crise em um legado de liberdade e impacto. Criador
        da{' '}
        <span style={{ color: '#c4a862', fontWeight: 600 }}>XGrow</span>,{' '}
        <span style={{ color: '#c4a862', fontWeight: 600 }}>EventX</span>,{' '}
        <span style={{ color: '#c4a862', fontWeight: 600 }}>E3T</span>,{' '}
        <span style={{ color: '#c4a862', fontWeight: 600 }}>D360</span> e{' '}
        <span style={{ color: '#c4a862', fontWeight: 600 }}>Neuroverse</span>.
      </p>

      {/* Divider */}
      <div style={{ height: '1px', background: '#1a3425' }} />

      {/* Agenda */}
      <div className="flex-1">
        <p className="section-label mb-3">AGENDA OFICIAL</p>
        <div>
          {AGENDA_EVENTS.map(({ date, event }) => (
            <div key={date} className="agenda-item">
              <span className="agenda-date">{date}</span>
              <span className="agenda-event">— {event}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div
        className="grid grid-cols-3 gap-2 pt-2"
        style={{ borderTop: '1px solid #1a3425' }}
      >
        {[
          { value: '500+', label: 'Empresários' },
          { value: '5', label: 'Empresas' },
          { value: '10+', label: 'Anos' },
        ].map(({ value, label }) => (
          <div key={label} className="text-center">
            <div
              className="font-brand font-bold"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '1.2rem',
                color: '#c4a862',
              }}
            >
              {value}
            </div>
            <div style={{ fontSize: '0.6rem', color: '#7a7268', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Center Column: Profile ─── */
function ProfileColumn() {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Decorative top line */}
      <div
        style={{
          width: '1px',
          height: '40px',
          background: 'linear-gradient(180deg, transparent, #c4a862)',
          marginBottom: '-20px',
        }}
      />

      <ProfileImage />

      {/* Name block */}
      <div className="text-center mt-2">
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.6rem',
            fontWeight: 600,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: '#c4a862',
            marginBottom: '0.35rem',
          }}
        >
          MENTORIA
        </p>
        <h1
          className="font-brand font-bold"
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #c4a862 0%, #d4bc80 50%, #c4a862 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.2,
          }}
        >
          FELIPE DAMASCENO
        </h1>
        <div className="gold-divider-center mt-3" />
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.78rem',
            color: '#7a7268',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginTop: '0.5rem',
          }}
        >
          Libertar empresários da operação exaustiva
        </p>
      </div>

      {/* Decorative badges */}
      <div className="flex flex-wrap justify-center gap-2 mt-1">
        {['XGrow', 'D360', 'EventX', 'E3T', 'Neuroverse'].map((brand) => (
          <span
            key={brand}
            style={{
              fontSize: '0.6rem',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.15em',
              color: '#7a7268',
              border: '1px solid #1a3425',
              borderRadius: '2rem',
              padding: '0.25rem 0.75rem',
              textTransform: 'uppercase',
            }}
          >
            {brand}
          </span>
        ))}
      </div>

      {/* Decorative bottom line */}
      <div
        style={{
          width: '1px',
          height: '40px',
          background: 'linear-gradient(180deg, #c4a862, transparent)',
          marginTop: '-10px',
        }}
      />
    </div>
  )
}

/* ─── Right Column: Phone + CTA ─── */
function SystemCard() {
  return (
    <div className="card-dark p-6 flex flex-col gap-6 h-full">
      {/* Header */}
      <div>
        <p className="section-label mb-2">Metodologia Exclusiva</p>
        <h3
          className="font-brand font-bold"
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: '1.15rem',
            color: '#f0ede6',
            lineHeight: 1.3,
          }}
        >
          SISTEMA{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #c4a862, #d4bc80)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            MILIONÁRIO
          </span>
        </h3>
        <div className="gold-divider mt-3" />
      </div>

      {/* Phone mockup */}
      <PhoneMockup />

      {/* Description */}
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.82rem',
          color: '#7a7268',
          lineHeight: 1.7,
          textAlign: 'center',
        }}
      >
        Um sistema completo para escalar seu negócio sem depender da sua
        presença diária. Da estratégia à execução.
      </p>

      {/* Feature list */}
      <ul className="flex flex-col gap-2 flex-1">
        {[
          'Estratégia de posicionamento',
          'Braço digital de faturamento',
          'Automação de processos',
          'Mentoria próxima e direta',
        ].map((item) => (
          <li
            key={item}
            className="flex items-center gap-2"
            style={{ fontSize: '0.78rem', color: '#7a7268', fontFamily: 'Inter, sans-serif' }}
          >
            <span
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: '#c4a862',
                flexShrink: 0,
              }}
            />
            {item}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a href="#main-content" className="btn-gold text-center block">
        Conhecer o Sistema
      </a>
    </div>
  )
}

/* ─── HERO SECTION ─── */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      style={{
        background: 'linear-gradient(180deg, #070e0a 0%, #0a1710 60%, #070e0a 100%)',
      }}
    >
      {/* Background texture overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26, 52, 37, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section label */}
        <div className="text-center mb-10">
          <p className="section-label">Bem-vindo ao Ecossistema</p>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left */}
          <div className="order-2 lg:order-1">
            <BioCard />
          </div>

          {/* Center */}
          <div className="order-1 lg:order-2">
            <ProfileColumn />
          </div>

          {/* Right */}
          <div className="order-3">
            <SystemCard />
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="flex justify-center mt-12">
          <a href="#main-content" aria-label="Rolar para conteúdo">
            <div
              style={{
                width: '28px',
                height: '44px',
                border: '1px solid #1a3425',
                borderRadius: '14px',
                display: 'flex',
                justifyContent: 'center',
                paddingTop: '8px',
              }}
            >
              <div
                style={{
                  width: '4px',
                  height: '8px',
                  background: '#c4a862',
                  borderRadius: '2px',
                  animation: 'fadeInUp 1.5s ease-in-out infinite alternate',
                }}
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
