import { useState } from 'react'

/* ============================================================
   FAQ.jsx
   Accordion FAQ section with WhatsApp CTA on the left.
   ============================================================ */

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'Como posso desenvolver um sistema personalizado para minha empresa?',
    answer:
      'Agende uma call de diagnóstico empresarial gratuita. Analisamos suas necessidades e apresentamos a melhor solução.',
  },
  {
    id: 2,
    question: 'Como funciona a Mentoria Potência Empresarial?',
    answer:
      'A mentoria é personalizada com acompanhamento próximo, estratégia sob medida e acesso direto ao mentor Felipe Damasceno.',
  },
  {
    id: 3,
    question: 'O que está incluído no Desafio VND?',
    answer:
      'O Desafio VND inclui treinamentos intensivos, comunidade exclusiva de empresários e estratégias práticas de marketing de autenticidade.',
  },
  {
    id: 4,
    question: 'Como funciona a área de membros Você no Digital?',
    answer:
      'Acesso a conteúdos exclusivos, ferramentas, templates e comunidade ativa de empresários. Atualizado regularmente.',
  },
]

/* ─── Single accordion item ─── */
function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className="accordion-item">
      <button
        className="accordion-trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
        id={`faq-question-${item.id}`}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            fontWeight: 500,
            color: isOpen ? '#c4a862' : '#f0ede6',
            lineHeight: 1.5,
            transition: 'color 0.2s ease',
            textAlign: 'left',
          }}
        >
          {item.question}
        </span>
        <span className={`accordion-icon ${isOpen ? 'open' : ''}`}>
          +
        </span>
      </button>
      <div
        id={`faq-answer-${item.id}`}
        role="region"
        aria-labelledby={`faq-question-${item.id}`}
        className={`accordion-content ${isOpen ? 'open' : ''}`}
      >
        <p>{item.answer}</p>
      </div>
    </div>
  )
}

/* ─── WhatsApp CTA Card ─── */
function WhatsAppCard() {
  return (
    <div
      className="sticky top-24 rounded-xl overflow-hidden"
      style={{
        background: '#151210',
        border: '1px solid #2a2218',
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: '3px',
          background: 'linear-gradient(90deg, #25D366, #20c45a)',
        }}
      />

      <div className="p-6 flex flex-col gap-5">
        {/* WhatsApp icon */}
        <div
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'rgba(37, 211, 102, 0.1)',
            border: '1px solid rgba(37, 211, 102, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#25D366">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </div>

        {/* Text */}
        <div>
          <h3
            className="font-brand"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#f0ede6',
              marginBottom: '0.5rem',
            }}
          >
            Fale Conosco
          </h3>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              color: '#7a7268',
              lineHeight: 1.65,
            }}
          >
            Quer entender melhor qual programa é ideal para sua empresa?
            Converse com nossa equipe agora mesmo.
          </p>
        </div>

        {/* WhatsApp button */}
        <a
          href="https://wa.me/5500000000000"
          className="btn-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          style={{ justifyContent: 'center' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Conhecer nossos serviços
        </a>

        {/* Response time note */}
        <div className="flex items-center gap-2">
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#25D366',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.68rem',
              color: '#7a7268',
            }}
          >
            Resposta em até 1 hora em dias úteis
          </span>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: '#2a2218' }} />

        {/* Alternative contact */}
        <div>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.68rem',
              color: '#7a7268',
              marginBottom: '0.5rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Ou agende uma call:
          </p>
          <a
            href="#"
            className="btn-gold-outline"
            style={{ display: 'block', textAlign: 'center', fontSize: '0.65rem' }}
          >
            Diagnóstico Gratuito
          </a>
        </div>
      </div>
    </div>
  )
}

/* ─── FAQ SECTION ─── */
export default function FAQ() {
  const [openId, setOpenId] = useState(null)

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="py-16 px-4 sm:px-6 lg:px-8"
      style={{ background: '#0c0a07' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="section-label mb-3">Suporte & Atendimento</p>
          <h2
            className="font-brand font-bold"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#f0ede6',
            }}
          >
            FAC —{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #c4a862, #d4bc80)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Perguntas
            </span>{' '}
            e Respostas
          </h2>
          <div className="gold-divider-center mt-4" />
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              color: '#7a7268',
              maxWidth: '440px',
              margin: '1rem auto 0',
              lineHeight: 1.7,
            }}
          >
            Encontre respostas para as principais dúvidas sobre nossos programas
            e metodologias.
          </p>
        </div>

        {/* 2-column layout: WhatsApp card left, Accordion right */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-start">
          {/* Left: WhatsApp CTA */}
          <div className="order-2 lg:order-1">
            <WhatsAppCard />
          </div>

          {/* Right: Accordion */}
          <div className="order-1 lg:order-2">
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: '#151210',
                border: '1px solid #2a2218',
              }}
            >
              <div className="px-6 py-4" style={{ borderBottom: '1px solid #2a2218' }}>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: '#c4a862',
                  }}
                >
                  Dúvidas Frequentes
                </p>
              </div>

              <div className="px-6">
                {FAQ_ITEMS.map((item) => (
                  <AccordionItem
                    key={item.id}
                    item={item}
                    isOpen={openId === item.id}
                    onToggle={() => handleToggle(item.id)}
                  />
                ))}
              </div>

              {/* Footer note */}
              <div
                className="px-6 py-4 flex items-center gap-3"
                style={{ borderTop: '1px solid #2a2218', background: 'rgba(42,34,24,0.15)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c4a862" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
                </svg>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.72rem',
                    color: '#7a7268',
                  }}
                >
                  Não encontrou sua resposta? Fale diretamente pelo WhatsApp.
                </p>
              </div>
            </div>

            {/* Additional info card */}
            <div
              className="mt-5 p-5 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-4"
              style={{
                background: '#151210',
                border: '1px solid #2a2218',
              }}
            >
              {[
                { label: 'Suporte', value: 'WhatsApp', icon: '💬' },
                { label: 'Horário', value: 'Seg–Sex 9h–18h', icon: '🕐' },
                { label: 'Resposta', value: 'Até 1 hora', icon: '⚡' },
              ].map((info) => (
                <div
                  key={info.label}
                  className="flex items-center gap-3"
                  style={{ borderRight: 'none' }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '0.5rem',
                      background: 'rgba(196,168,98,0.08)',
                      border: '1px solid rgba(196,168,98,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      flexShrink: 0,
                    }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.6rem',
                        color: '#7a7268',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '0.1rem',
                      }}
                    >
                      {info.label}
                    </p>
                    <p
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.8rem',
                        color: '#f0ede6',
                        fontWeight: 500,
                      }}
                    >
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
