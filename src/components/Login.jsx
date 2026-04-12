import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      localStorage.setItem('token', data.token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Erro ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0c0a07',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#151210',
        border: '1px solid #2a2218',
        borderRadius: '0.75rem',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '380px',
      }}>
        <h1 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize: '1.5rem',
          fontWeight: 700,
          color: '#c9a84e',
          textAlign: 'center',
          marginBottom: '0.3rem',
        }}>
          Painel de Gestão
        </h1>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.75rem',
          color: '#6a5a48',
          textAlign: 'center',
          marginBottom: '2rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          Agenda Oficial
        </p>

        {error && (
          <div style={{
            background: 'rgba(220, 50, 50, 0.1)',
            border: '1px solid rgba(220, 50, 50, 0.3)',
            borderRadius: '0.5rem',
            padding: '0.75rem',
            marginBottom: '1.25rem',
            fontSize: '0.82rem',
            color: '#e05555',
            fontFamily: 'Inter, sans-serif',
          }}>
            {error}
          </div>
        )}

        <label style={labelStyle}>E-mail</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={inputStyle}
          placeholder="seu@email.com"
        />

        <label style={{ ...labelStyle, marginTop: '1rem' }}>Senha</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={inputStyle}
          placeholder="••••••••"
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: '1.5rem',
            width: '100%',
            padding: '0.8rem',
            background: loading ? '#3a3028' : 'linear-gradient(135deg, #c9a84e, #a8872e)',
            color: '#0c0a07',
            border: 'none',
            borderRadius: '0.5rem',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            letterSpacing: '0.05em',
          }}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>

        <a href="/" style={{
          display: 'block',
          marginTop: '1.25rem',
          textAlign: 'center',
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.75rem',
          color: '#6a5a48',
          textDecoration: 'none',
        }}>
          &larr; Voltar ao site
        </a>
      </form>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.7rem',
  color: '#b0a090',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  marginBottom: '0.4rem',
}

const inputStyle = {
  width: '100%',
  padding: '0.7rem 0.85rem',
  background: '#0c0a07',
  border: '1px solid #2a2218',
  borderRadius: '0.5rem',
  color: '#f0ede6',
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.85rem',
  outline: 'none',
  boxSizing: 'border-box',
}
