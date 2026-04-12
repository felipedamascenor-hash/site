/* ============================================================
   MainContent.jsx
   3-column layout:
     LEFT  – MOVIMENTOS sidebar
     CENTER – stacked product cards (dynamic)
     RIGHT  – SOLUTIONS sidebar
   ============================================================ */
import { useState, useEffect } from 'react'

/* Data fetched from API */

/* Products are now fetched from API */

/* ─── Left Sidebar ─── */
function MovimentosSidebar({ items: MOVIMENTOS }) {
  return (
    <aside className="flex flex-col gap-4">
      {/* Title */}
      <div>
        <p className="section-label">MOVIMENTOS</p>
        <div className="gold-divider mt-2" />
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-3">
        {MOVIMENTOS.map((item) => (
          <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="movimento-card">
            <span className="movimento-dot" />
            <div className="flex flex-col gap-0.5">
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: '#f0ede6',
                  lineHeight: 1.3,
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.68rem',
                  color: '#7a7268',
                }}
              >
                {item.description}
              </span>
            </div>
            <svg
              className="ml-auto flex-shrink-0"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M2.5 6h7M6.5 3l3 3-3 3"
                stroke="#c4a862"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ))}
      </div>

      {/* Decorative element */}
      <div
        className="mt-4 p-4 rounded-lg"
        style={{
          background: 'linear-gradient(135deg, rgba(196,168,98,0.05) 0%, rgba(42,34,24,0.3) 100%)',
          border: '1px solid rgba(42,34,24,0.8)',
        }}
      >
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.72rem',
            color: '#7a7268',
            lineHeight: 1.6,
          }}
        >
          Ecossistema completo de educação empresarial para escalar com
          propósito.
        </p>
        <a
          href="#"
          style={{
            display: 'inline-block',
            marginTop: '0.75rem',
            fontSize: '0.65rem',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#c4a862',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Ver todos →
        </a>
      </div>
    </aside>
  )
}

/* ─── Product Card ─── */
function ProductCard({ product }) {
  const { tag, title, description, cta_label, cta_link, badge, badge_label, highlight, image } = product

  return (
    <article
      className="flex flex-col gap-4 p-6 rounded-xl transition-all duration-300"
      style={{
        background: image
          ? `linear-gradient(to right, rgba(12,10,7,0.92), rgba(12,10,7,0.75)), url(${image}) center/cover no-repeat`
          : highlight ? 'linear-gradient(145deg, #151210, #1a1715)' : '#151210',
        border: highlight ? '1px solid rgba(196,168,98,0.35)' : '1px solid #2a2218',
        boxShadow: highlight ? '0 0 20px rgba(196,168,98,0.12)' : 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(196,168,98,0.5)'
        e.currentTarget.style.boxShadow = '0 0 24px rgba(196,168,98,0.2)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = highlight ? 'rgba(196,168,98,0.35)' : '#2a2218'
        e.currentTarget.style.boxShadow = highlight ? '0 0 20px rgba(196,168,98,0.12)' : 'none'
      }}
    >
        {/* Tag + Badge row */}
        <div className="flex items-center justify-between">
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.6rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: highlight ? '#c4a862' : '#7a7268',
              padding: '0.2rem 0.6rem',
              border: `1px solid ${highlight ? 'rgba(196,168,98,0.4)' : '#2a2218'}`,
              borderRadius: '2rem',
            }}
          >
            {tag}
          </span>
          {badge && (
            <div className="text-right">
              <span
                className="font-brand font-bold"
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: '1.4rem',
                  color: '#c4a862',
                  lineHeight: 1,
                }}
              >
                {badge}
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.58rem',
                  color: '#7a7268',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                }}
              >
                {badge_label}
              </span>
            </div>
          )}
        </div>

        {/* Title */}
        <div>
          <h3
            className="font-brand font-bold"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#f0ede6',
              letterSpacing: '0.03em',
              lineHeight: 1.3,
            }}
          >
            {title}
          </h3>
          <div
            style={{
              width: '2rem',
              height: '2px',
              background: highlight
                ? 'linear-gradient(90deg, #c4a862, #d4bc80)'
                : 'linear-gradient(90deg, #2a2218, #3a3028)',
              marginTop: '0.5rem',
            }}
          />
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.85rem',
            color: '#7a7268',
            lineHeight: 1.75,
            flex: 1,
          }}
        >
          {description}
        </p>

        {/* CTA */}
        {cta_label && cta_link && (
          <div className="mt-2">
            <a href={cta_link} className="btn-gold inline-block">
              {cta_label}
            </a>
          </div>
        )}

        {/* Footer metrics for non-highlighted */}
        {!highlight && !cta_label && (
          <div
            className="flex items-center gap-2 pt-3"
            style={{ borderTop: '1px solid #2a2218' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" stroke="#c4a862" strokeWidth="1" />
              <path d="M7 4v3.5l2 1.5" stroke="#c4a862" strokeWidth="1" strokeLinecap="round" />
            </svg>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.68rem',
                color: '#7a7268',
                letterSpacing: '0.05em',
              }}
            >
              Acesso imediato após confirmação
            </span>
          </div>
        )}
    </article>
  )
}

/* ─── Right Sidebar ─── */
function SolutionsSidebar({ items: SOLUTIONS }) {
  return (
    <aside className="flex flex-col gap-4">
      {/* Title */}
      <div>
        <p className="section-label">SOLUTIONS</p>
        <div className="gold-divider mt-2" />
      </div>

      {/* Solutions list */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: '1px solid #2a2218', background: '#151210' }}
      >
        {SOLUTIONS.map((item, idx) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="solution-item"
            style={{
              textDecoration: 'none',
              color: '#f0ede6',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.85rem',
              fontWeight: 500,
              borderBottom: idx < SOLUTIONS.length - 1 ? '1px solid #2a2218' : 'none',
            }}
          >
            {/* Number */}
            <span
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '0.65rem',
                color: '#c4a862',
                fontWeight: 700,
                minWidth: '1.25rem',
              }}
            >
              0{item.id}
            </span>
            {item.label}
            <svg
              className="solution-arrow ml-auto"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M2.5 6h7M6.5 3l3 3-3 3"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ))}
      </div>

      {/* Quick contact block */}
      <div
        className="p-4 rounded-xl mt-2"
        style={{ background: '#0f0d0a', border: '1px solid #2a2218' }}
      >
        <p className="section-label mb-2" style={{ fontSize: '0.6rem' }}>
          CONTATO RÁPIDO
        </p>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.75rem',
            color: '#7a7268',
            lineHeight: 1.6,
            marginBottom: '0.75rem',
          }}
        >
          Fale diretamente com a equipe para tirar dúvidas sobre qualquer programa.
        </p>
        <a
          href="https://wa.me/5500000000000"
          className="btn-whatsapp"
          style={{ fontSize: '0.68rem', padding: '0.5rem 1rem' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          WhatsApp
        </a>
      </div>

      {/* Social proof */}
      <div
        className="p-4 rounded-xl"
        style={{ background: '#0f0d0a', border: '1px solid #2a2218' }}
      >
        <div className="flex items-center gap-2 mb-2">
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="10" height="10" viewBox="0 0 10 10" fill="#c4a862">
              <polygon points="5,0.5 6.5,3.5 9.5,4 7,6.5 7.5,9.5 5,8 2.5,9.5 3,6.5 0.5,4 3.5,3.5" />
            </svg>
          ))}
          <span style={{ fontSize: '0.65rem', color: '#7a7268', marginLeft: '2px' }}>5.0</span>
        </div>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.72rem',
            color: '#7a7268',
            lineHeight: 1.6,
            fontStyle: 'italic',
          }}
        >
          "Resultados reais, metodologia comprovada. Felipe mudou o rumo da minha empresa."
        </p>
        <p
          style={{
            fontSize: '0.62rem',
            color: '#c4a862',
            fontFamily: 'Inter, sans-serif',
            marginTop: '0.5rem',
            fontWeight: 600,
          }}
        >
          — Empresário parceiro
        </p>
      </div>
    </aside>
  )
}

/* ─── MAIN CONTENT SECTION ─── */
export default function MainContent() {
  const [products, setProducts] = useState([])
  const [movimentos, setMovimentos] = useState([])
  const [solutions, setSolutions] = useState([])

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts).catch(() => setProducts([]))
    fetch('/api/movimentos').then(r => r.json()).then(setMovimentos).catch(() => setMovimentos([]))
    fetch('/api/solutions').then(r => r.json()).then(setSolutions).catch(() => setSolutions([]))
  }, [])

  return (
    <section
      id="main-content"
      className="py-16 px-4 sm:px-6 lg:px-8"
      style={{ background: '#0c0a07' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="section-label mb-3">Programas & Soluções</p>
          <h2
            className="font-brand font-bold"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 700,
              color: '#f0ede6',
              letterSpacing: '0.04em',
            }}
          >
            ESCOLHA O SEU{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #c4a862, #d4bc80)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              PRÓXIMO PASSO
            </span>
          </h2>
          <div className="gold-divider-center mt-4" />
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              color: '#7a7268',
              maxWidth: '480px',
              margin: '1rem auto 0',
              lineHeight: 1.7,
            }}
          >
            Programas desenvolvidos para empresários que querem crescer de forma
            estruturada e sustentável.
          </p>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_220px] xl:grid-cols-[240px_1fr_240px] gap-6 items-start">
          {/* Left sidebar */}
          <div className="order-2 lg:order-1">
            <MovimentosSidebar items={movimentos} />
          </div>

          {/* Center – product cards */}
          <div className="order-1 lg:order-2 flex flex-col gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Right sidebar */}
          <div className="order-3">
            <SolutionsSidebar items={solutions} />
          </div>
        </div>
      </div>
    </section>
  )
}
