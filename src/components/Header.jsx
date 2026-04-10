import { useState, useEffect } from 'react'
import Logo from './Logo'

const NAV_LINKS = [
  { label: 'Mentoria', href: '#hero' },
  { label: 'Programas', href: '#main-content' },
  { label: 'Encontro', href: '#encontro' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: 'https://wa.me/5500000000000' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled
          ? 'rgba(7, 14, 10, 0.95)'
          : 'rgba(7, 14, 10, 0.7)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid #1a3425' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* ── Logo + Brand Name ── */}
          <a href="#" className="flex items-center gap-3 group" aria-label="Felipe Damasceno - Home">
            <Logo size={36} />
            <div className="flex flex-col leading-none">
              <span
                className="section-label"
                style={{ fontSize: '0.55rem', letterSpacing: '0.3em', color: '#c4a862', lineHeight: 1.2 }}
              >
                MENTORIA
              </span>
              <span
                className="font-brand font-bold text-gold-gradient"
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: '1rem',
                  letterSpacing: '0.05em',
                  background: 'linear-gradient(135deg, #c4a862 0%, #d4bc80 50%, #c4a862 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1.2,
                }}
              >
                FELIPE DAMASCENO
              </span>
            </div>
          </a>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5500000000000"
              className="btn-gold"
              style={{ fontSize: '0.65rem', padding: '0.5rem 1.25rem' }}
            >
              Agendar Call
            </a>
          </nav>

          {/* ── Mobile Menu Button ── */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            <span
              className="block h-px w-6 bg-gold transition-all duration-300"
              style={{
                backgroundColor: '#c4a862',
                transform: menuOpen ? 'translateY(5px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block h-px w-6 transition-all duration-300"
              style={{
                backgroundColor: '#c4a862',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block h-px w-6 transition-all duration-300"
              style={{
                backgroundColor: '#c4a862',
                transform: menuOpen ? 'translateY(-5px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* ── Mobile Menu Drawer ── */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? '320px' : '0',
          opacity: menuOpen ? 1 : 0,
          backgroundColor: 'rgba(7, 14, 10, 0.98)',
          borderTop: menuOpen ? '1px solid #1a3425' : 'none',
        }}
      >
        <nav className="flex flex-col px-6 py-4 gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link py-3 border-b"
              style={{ borderColor: '#1a3425' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="https://wa.me/5500000000000"
              className="btn-gold block text-center"
              onClick={() => setMenuOpen(false)}
            >
              Agendar Call
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
