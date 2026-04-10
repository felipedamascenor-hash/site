/* ============================================================
   EncontroOnline.jsx
   Full-width section promoting the online event.
   ============================================================ */

export default function EncontroOnline() {
  return (
    <section
      id="encontro"
      className="py-16 px-4 sm:px-6 lg:px-8"
      style={{ background: '#0a1710' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main card */}
        <div
          className="relative overflow-hidden rounded-2xl p-8 md:p-12 lg:p-16"
          style={{
            background: 'linear-gradient(145deg, #0d2219 0%, #0a1a10 50%, #0d2219 100%)',
            border: '1px solid rgba(196, 168, 98, 0.25)',
            boxShadow: '0 0 60px rgba(0,0,0,0.5), inset 0 0 60px rgba(26,52,37,0.15)',
          }}
        >
          {/* Background decorative elements */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(196,168,98,0.07) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-40px',
              left: '-40px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(26,52,37,0.4) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* Content grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left: Text content */}
            <div>
              {/* Event badge */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.3rem 0.9rem',
                    background: 'rgba(196,168,98,0.1)',
                    border: '1px solid rgba(196,168,98,0.3)',
                    borderRadius: '2rem',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.6rem',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#c4a862',
                  }}
                >
                  <span
                    style={{
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      background: '#c4a862',
                      boxShadow: '0 0 6px #c4a862',
                      animation: 'pulseGold 2s ease-in-out infinite',
                    }}
                  />
                  Evento Ao Vivo
                </span>
              </div>

              {/* Title */}
              <h2
                className="font-brand font-bold mb-4"
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  lineHeight: 1.1,
                }}
              >
                <span style={{ color: '#f0ede6' }}>ENCONTRO</span>
                <br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #c4a862 0%, #d4bc80 50%, #c4a862 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ONLINE
                </span>
              </h2>

              <div
                style={{
                  width: '3rem',
                  height: '2px',
                  background: 'linear-gradient(90deg, #c4a862, transparent)',
                  marginBottom: '1.5rem',
                }}
              />

              {/* Description */}
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.95rem',
                  color: '#7a7268',
                  lineHeight: 1.8,
                  maxWidth: '500px',
                  marginBottom: '2rem',
                }}
              >
                Conheça a nova forma de se fazer MKT 100% direcionada para
                empresários que querem se tornar autoridade sem ter que ficar
                fazendo dancinha, postando vários conteúdos toda hora e ainda
                implementar uma máquina de vendas online.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  'Marketing de Autenticidade',
                  'Máquina de Vendas',
                  'Autoridade Digital',
                  'Sem Tráfego Pago',
                ].map((feat) => (
                  <span
                    key={feat}
                    style={{
                      padding: '0.3rem 0.8rem',
                      background: 'rgba(26,52,37,0.6)',
                      border: '1px solid #1a3425',
                      borderRadius: '0.375rem',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.68rem',
                      color: '#f0ede6',
                      letterSpacing: '0.03em',
                    }}
                  >
                    {feat}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4 items-center">
                <a href="#" className="btn-gold">
                  Garantir Minha Vaga
                </a>
                <a
                  href="https://wa.me/5500000000000"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    color: '#c4a862',
                    textDecoration: 'none',
                    letterSpacing: '0.05em',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#c4a862">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Tirar dúvidas
                </a>
              </div>
            </div>

            {/* Right: Event info card */}
            <div className="flex justify-center lg:justify-end">
              <div
                className="w-full max-w-xs"
                style={{
                  background: 'rgba(7,14,10,0.7)',
                  border: '1px solid rgba(196,168,98,0.2)',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {/* Card header */}
                <div
                  style={{
                    padding: '1rem 1.5rem',
                    borderBottom: '1px solid rgba(26,52,37,0.8)',
                    background: 'rgba(26,52,37,0.2)',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.6rem',
                      fontWeight: 600,
                      letterSpacing: '0.25em',
                      textTransform: 'uppercase',
                      color: '#c4a862',
                    }}
                  >
                    PRÓXIMA EDIÇÃO
                  </p>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col gap-5">
                  {/* Date */}
                  <div className="flex items-start gap-4">
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        background: 'rgba(196,168,98,0.1)',
                        border: '1px solid rgba(196,168,98,0.25)',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c4a862" strokeWidth="1.5">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: '"Playfair Display", Georgia, serif',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          color: '#c4a862',
                          lineHeight: 1.2,
                        }}
                      >
                        15 de Abril
                      </p>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.72rem',
                          color: '#7a7268',
                        }}
                      >
                        Imersão VND — 2025
                      </p>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex items-start gap-4">
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        background: 'rgba(196,168,98,0.1)',
                        border: '1px solid rgba(196,168,98,0.25)',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c4a862" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 3" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: '"Playfair Display", Georgia, serif',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          color: '#f0ede6',
                          lineHeight: 1.2,
                        }}
                      >
                        19h00 (BRT)
                      </p>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.72rem',
                          color: '#7a7268',
                        }}
                      >
                        Horário de Brasília
                      </p>
                    </div>
                  </div>

                  {/* Format */}
                  <div className="flex items-start gap-4">
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        background: 'rgba(196,168,98,0.1)',
                        border: '1px solid rgba(196,168,98,0.25)',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c4a862" strokeWidth="1.5">
                        <path d="M15 10l4.553-2.277A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: '"Playfair Display", Georgia, serif',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          color: '#f0ede6',
                          lineHeight: 1.2,
                        }}
                      >
                        100% Online
                      </p>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.72rem',
                          color: '#7a7268',
                        }}
                      >
                        Zoom • Link enviado por e-mail
                      </p>
                    </div>
                  </div>

                  {/* Spots remaining */}
                  <div
                    style={{
                      padding: '0.75rem 1rem',
                      background: 'rgba(196,168,98,0.06)',
                      border: '1px solid rgba(196,168,98,0.15)',
                      borderRadius: '0.5rem',
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.68rem',
                          color: '#7a7268',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Vagas restantes
                      </span>
                      <span
                        style={{
                          fontFamily: '"Playfair Display", Georgia, serif',
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          color: '#c4a862',
                        }}
                      >
                        23/50
                      </span>
                    </div>
                    {/* Progress bar */}
                    <div
                      style={{
                        height: '3px',
                        background: '#1a3425',
                        borderRadius: '2px',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '54%',
                          height: '100%',
                          background: 'linear-gradient(90deg, #c4a862, #d4bc80)',
                          borderRadius: '2px',
                        }}
                      />
                    </div>
                  </div>

                  {/* CTA */}
                  <a href="#" className="btn-gold text-center block">
                    Garantir Minha Vaga
                  </a>

                  {/* Guarantee note */}
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.65rem',
                      color: '#7a7268',
                      textAlign: 'center',
                      lineHeight: 1.5,
                    }}
                  >
                    Acesso gratuito · Sem cartão de crédito
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
