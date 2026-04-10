import Logo from './Logo'

/* ============================================================
   Footer.jsx
   Dark footer with logo, CNPJ, Instagram, copyright.
   ============================================================ */

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      style={{
        background: '#040a06',
        borderTop: '1px solid #1a3425',
      }}
    >
      {/* Upper footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">

          {/* Brand column */}
          <div className="flex flex-col items-center md:items-start gap-4 col-span-1 md:col-span-1">
            {/* Logo + Name */}
            <div className="flex items-center gap-3">
              <Logo size={38} />
              <div className="flex flex-col leading-none">
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.5rem',
                    fontWeight: 600,
                    letterSpacing: '0.35em',
                    textTransform: 'uppercase',
                    color: '#c4a862',
                    lineHeight: 1.2,
                  }}
                >
                  MENTORIA
                </span>
                <span
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    background: 'linear-gradient(135deg, #c4a862, #d4bc80)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    lineHeight: 1.2,
                  }}
                >
                  FELIPE DAMASCENO
                </span>
              </div>
            </div>

            {/* Tagline */}
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.78rem',
                color: '#7a7268',
                lineHeight: 1.7,
                maxWidth: '220px',
              }}
            >
              Libertar empresários da operação exaustiva através de mentoria,
              estratégia e sistemas comprovados.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3 mt-1">
              <a
                href="#"
                aria-label="Instagram de Felipe Damasceno"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '0.5rem',
                  border: '1px solid #1a3425',
                  background: 'rgba(26,52,37,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'border-color 0.2s ease, background 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#c4a862'
                  e.currentTarget.style.background = 'rgba(196,168,98,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1a3425'
                  e.currentTarget.style.background = 'rgba(26,52,37,0.3)'
                }}
              >
                {/* Instagram SVG inline */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#c4a862"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="#c4a862" />
                </svg>
              </a>

              {/* WhatsApp icon */}
              <a
                href="https://wa.me/5500000000000"
                aria-label="WhatsApp de Felipe Damasceno"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '0.5rem',
                  border: '1px solid #1a3425',
                  background: 'rgba(26,52,37,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'border-color 0.2s ease, background 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#25D366'
                  e.currentTarget.style.background = 'rgba(37,211,102,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1a3425'
                  e.currentTarget.style.background = 'rgba(26,52,37,0.3)'
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-3">
            <h4
              className="section-label mb-1"
              style={{ color: '#c4a862' }}
            >
              Programas
            </h4>
            {[
              'Potência Empresarial',
              'Você no Digital',
              'Desafio VND',
              'Empreenda Jovem',
              'DNA do Reino',
            ].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.8rem',
                  color: '#7a7268',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease, padding-left 0.2s ease',
                  display: 'block',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#c4a862'
                  e.currentTarget.style.paddingLeft = '6px'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#7a7268'
                  e.currentTarget.style.paddingLeft = '0'
                }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Company info */}
          <div className="flex flex-col gap-4">
            <h4 className="section-label mb-1" style={{ color: '#c4a862' }}>
              Empresa
            </h4>
            <div>
              <p
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: '#f0ede6',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '0.25rem',
                }}
              >
                PEO CONSULTING
              </p>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.72rem',
                  color: '#7a7268',
                }}
              >
                CNPJ 01.2983/0001-78
              </p>
            </div>

            <div
              style={{
                height: '1px',
                background: '#1a3425',
                width: '100%',
              }}
            />

            <div className="flex flex-col gap-2">
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.68rem',
                  color: '#7a7268',
                  lineHeight: 1.6,
                }}
              >
                Mentoria e estratégia empresarial para
                <br />
                quem quer escalar com liberdade.
              </p>
            </div>

            <a
              href="https://wa.me/5500000000000"
              className="btn-gold-outline"
              style={{ fontSize: '0.65rem', textAlign: 'center', display: 'block' }}
            >
              Agendar Diagnóstico
            </a>
          </div>
        </div>
      </div>

      {/* Gold separator */}
      <div
        style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, #1a3425 20%, rgba(196,168,98,0.3) 50%, #1a3425 80%, transparent 100%)',
        }}
      />

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Copyright */}
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.7rem',
              color: '#7a7268',
              letterSpacing: '0.03em',
            }}
          >
            &copy; {currentYear} Felipe Damasceno. Todos os direitos reservados.
          </p>

          {/* Center logo */}
          <div className="flex items-center gap-2">
            <Logo size={18} />
            <span
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#7a7268',
              }}
            >
              Felipe Damasceno
            </span>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-4">
            {['Privacidade', 'Termos'].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.68rem',
                  color: '#7a7268',
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#c4a862' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#7a7268' }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
