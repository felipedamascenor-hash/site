import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const EMPTY_AGENDA = { date: '', label: '', description: '', time: '', location: '', cta_text: '', cta_link: '', image: '', external_url: '' }
const EMPTY_PRODUCT = { tag: '', title: '', description: '', cta_label: '', cta_link: '', badge: '', badge_label: '', highlight: false, image: '' }

export default function Dashboard() {
  const [tab, setTab] = useState('agenda')
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) { navigate('/login'); return }
    fetch('/api/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .catch(() => { localStorage.removeItem('token'); navigate('/login') })
  }, [])

  function logout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0c0a07', padding: '1.5rem', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #2a2218' }}>
          <div>
            <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.3rem', fontWeight: 700, color: '#c9a84e', margin: 0 }}>
              Painel de Gestão
            </h1>
            <p style={subLabel}>Administração do site</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <a href="/" style={btnOutline}>Ver site</a>
            <button onClick={logout} style={btnDanger}>Sair</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem', background: '#151210', borderRadius: '0.5rem', padding: '0.25rem', border: '1px solid #2a2218' }}>
          {[['agenda', 'Agenda'], ['products', 'Produtos'], ['sidebars', 'Sidebars']].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                flex: 1, padding: '0.6rem', border: 'none', borderRadius: '0.4rem', fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.05em',
                background: tab === key ? 'linear-gradient(135deg, #c9a84e, #a8872e)' : 'transparent',
                color: tab === key ? '#0c0a07' : '#6a5a48',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'agenda' && <AgendaTab token={token} />}
        {tab === 'products' && <ProductsTab token={token} />}
        {tab === 'sidebars' && <SidebarsTab token={token} />}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   AGENDA TAB
   ═══════════════════════════════════════ */
function AgendaTab({ token }) {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_AGENDA)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)

  useEffect(() => { loadItems() }, [])

  async function loadItems() {
    setLoading(true)
    const res = await fetch('/api/admin/agenda', { headers: { Authorization: `Bearer ${token}` } })
    setItems(await res.json())
    setLoading(false)
  }

  async function handleSave(e) {
    e.preventDefault()
    const url = editing ? `/api/agenda/${editing}` : '/api/agenda'
    await fetch(url, { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(form) })
    setForm(EMPTY_AGENDA); setEditing(null); setShowForm(false); loadItems()
  }

  async function handleDelete(id) {
    if (!confirm('Remover este item da agenda?')) return
    await fetch(`/api/agenda/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    loadItems()
  }

  function startEdit(item) {
    setEditing(item.id)
    setForm({ date: item.date||'', label: item.label||'', description: item.description||'', time: item.time||'', location: item.location||'', cta_text: item.cta_text||'', cta_link: item.cta_link||'', image: item.image||'', external_url: item.external_url||'' })
    setShowForm(true)
  }

  function cancelEdit() { setEditing(null); setForm(EMPTY_AGENDA); setShowForm(false) }
  const set = (f) => (e) => setForm({ ...form, [f]: e.target.value })

  async function handleUpload(e, field) {
    const file = e.target.files?.[0]; if (!file) return; e.target.value = ''
    setUploading(true)
    try {
      const fd = new FormData(); fd.append('image', file)
      const res = await fetch('/api/upload', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: fd })
      const data = await res.json(); if (!res.ok) throw new Error(data.error)
      setForm(prev => ({ ...prev, [field]: data.url }))
    } catch (err) { alert('Erro no upload: ' + err.message) }
    finally { setUploading(false) }
  }

  async function move(id, dir) {
    const idx = items.findIndex(i => i.id === id)
    const newItems = [...items]
    const [item] = newItems.splice(idx, 1)
    newItems.splice(idx + dir, 0, item)
    setItems(newItems)
    await fetch('/api/agenda-reorder', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ ids: newItems.map(i => i.id) }) })
  }

  return (
    <>
      {!showForm && (
        <button onClick={() => { setEditing(null); setForm(EMPTY_AGENDA); setShowForm(true) }} style={{ ...btnGold, marginBottom: '1.5rem', width: '100%', padding: '0.8rem' }}>
          + Novo Evento
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSave} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <p style={{ ...subLabel, margin: 0 }}>{editing ? 'Editar evento' : 'Novo evento'}</p>
            <button type="button" onClick={cancelEdit} style={{ ...btnAction, fontSize: '1.1rem', color: '#6a5a48' }}>&#10005;</button>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ flex: '0 0 100px' }}><label style={labelStyle}>Data *</label><input placeholder="dd/mm" value={form.date} onChange={set('date')} required style={inputStyle} /></div>
            <div style={{ flex: '0 0 100px' }}><label style={labelStyle}>Horário</label><input placeholder="HH:MM" value={form.time} onChange={set('time')} style={inputStyle} /></div>
            <div style={{ flex: 1 }}><label style={labelStyle}>Local</label><input placeholder="Cidade, online..." value={form.location} onChange={set('location')} style={inputStyle} /></div>
          </div>

          <div style={{ marginBottom: '0.75rem' }}><label style={labelStyle}>Nome do evento *</label><input placeholder="Ex: Imersão VND" value={form.label} onChange={set('label')} required style={inputStyle} /></div>

          <div style={{ marginBottom: '0.75rem', padding: '1rem', background: '#0c0a07', border: '1px solid #2a2218', borderRadius: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: form.external_url ? '0.75rem' : 0 }}>
              <label style={{ ...labelStyle, margin: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input type="checkbox" checked={!!form.external_url} onChange={e => setForm({ ...form, external_url: e.target.checked ? (form.external_url || 'https://') : '' })} style={{ accentColor: '#c9a84e' }} />Usar link externo
              </label>
              <span style={{ fontSize: '0.65rem', color: '#4a3f35' }}>{form.external_url ? 'Redireciona para URL externa' : 'Usa página dedicada /evento/...'}</span>
            </div>
            {form.external_url && <input placeholder="https://exemplo.com/pagina-do-evento" value={form.external_url} onChange={set('external_url')} style={inputStyle} />}
          </div>

          <div style={{ marginBottom: '0.75rem' }}><label style={labelStyle}>Descrição</label><textarea placeholder="Descreva o evento..." value={form.description} onChange={set('description')} rows={4} style={{ ...inputStyle, resize: 'vertical' }} /></div>

          <div style={{ marginBottom: '0.75rem' }}>
            <label style={labelStyle}>Banner horizontal <span style={{ color: '#4a3f35', fontWeight: 400, textTransform: 'none', letterSpacing: 'normal' }}>— 1600 x 560px</span></label>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <input placeholder="URL — https://..." value={form.image} onChange={set('image')} style={{ ...inputStyle, flex: 1 }} />
              <span style={{ fontSize: '0.65rem', color: '#4a3f35', flexShrink: 0 }}>ou</span>
              <label style={uploadBtnStyle}>{uploading ? 'Enviando...' : 'Upload'}<input type="file" accept="image/*" style={{ display: 'none' }} disabled={uploading} onChange={e => handleUpload(e, 'image')} /></label>
            </div>
            {form.image && <div style={{ marginTop: '0.5rem', borderRadius: '0.4rem', overflow: 'hidden', border: '1px solid #2a2218', maxHeight: '120px' }}><img src={form.image} alt="Preview" style={{ width: '100%', display: 'block', objectFit: 'cover', maxHeight: '120px' }} /></div>}
          </div>

          <div style={{ padding: '1rem', background: '#0c0a07', border: '1px solid #2a2218', borderRadius: '0.5rem', marginBottom: '1.25rem' }}>
            <label style={{ ...labelStyle, marginBottom: '0.75rem' }}>Botão de redirecionamento</label>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <div style={{ flex: 1 }}><input placeholder="Texto — Ex: Quero participar" value={form.cta_text} onChange={set('cta_text')} style={inputStyle} /></div>
              <div style={{ flex: 1 }}><input placeholder="Link — https://..." value={form.cta_link} onChange={set('cta_link')} style={inputStyle} /></div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="submit" style={{ ...btnGold, flex: 1 }}>{editing ? 'Salvar alterações' : 'Criar evento'}</button>
            <button type="button" onClick={cancelEdit} style={btnCancel}>Cancelar</button>
          </div>
        </form>
      )}

      <div style={cardStyle}>
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #2a2218', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ ...subLabel, margin: 0 }}>Eventos na agenda</p>
          <span style={{ fontSize: '0.7rem', color: '#6a5a48' }}>{items.length} {items.length === 1 ? 'item' : 'itens'}</span>
        </div>
        {loading ? <p style={emptyText}>Carregando...</p> : items.length === 0 ? <p style={emptyText}>Nenhum evento cadastrado.</p> : items.map((item, idx) => (
          <div key={item.id} style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #1a1815' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <button disabled={idx === 0} onClick={() => move(item.id, -1)} style={{ ...btnAction, fontSize: '0.7rem', opacity: idx === 0 ? 0.3 : 1, padding: '0 0.3rem' }}>&#9650;</button>
                <button disabled={idx === items.length - 1} onClick={() => move(item.id, 1)} style={{ ...btnAction, fontSize: '0.7rem', opacity: idx === items.length - 1 ? 0.3 : 1, padding: '0 0.3rem' }}>&#9660;</button>
              </div>
              <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '0.85rem', fontWeight: 700, color: '#c9a84e', minWidth: '3rem' }}>{item.date}</span>
              <span style={{ width: '1.5rem', height: '1px', background: '#3a3028', flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: '0.85rem', color: '#f0ede6', fontWeight: 500 }}>{item.label}</span>
              <a href={item.external_url || `/evento/${item.slug}`} target="_blank" rel="noopener noreferrer" title={item.external_url ? 'Link externo' : 'Página dedicada'} style={{ ...btnAction, fontSize: '0.8rem', color: item.external_url ? '#c9a84e' : '#6a5a48', textDecoration: 'none' }}>{item.external_url ? '\u2197' : '\u{1F517}'}</a>
              <button onClick={() => startEdit(item)} title="Editar" style={btnAction}>&#9998;</button>
              <button onClick={() => handleDelete(item.id)} title="Remover" style={{ ...btnAction, color: '#e05555' }}>&#10005;</button>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.4rem', flexWrap: 'wrap', paddingLeft: '1.8rem' }}>
              {item.time && <span style={metaStyle}>&#128336; {item.time}</span>}
              {item.location && <span style={metaStyle}>&#128205; {item.location}</span>}
              {item.external_url ? <span style={{ ...metaStyle, color: '#c9a84e' }}>&#8599; Link externo</span> : <span style={metaStyle}>/{item.slug}</span>}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

/* ═══════════════════════════════════════
   PRODUCTS TAB
   ═══════════════════════════════════════ */
function ProductsTab({ token }) {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)

  useEffect(() => { loadItems() }, [])

  async function loadItems() {
    setLoading(true)
    const res = await fetch('/api/products')
    setItems(await res.json())
    setLoading(false)
  }

  async function handleSave(e) {
    e.preventDefault()
    const url = editing ? `/api/products/${editing}` : '/api/products'
    await fetch(url, { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(form) })
    setForm(EMPTY_PRODUCT); setEditing(null); setShowForm(false); loadItems()
  }

  async function handleDelete(id) {
    if (!confirm('Remover este produto?')) return
    await fetch(`/api/products/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    loadItems()
  }

  function startEdit(item) {
    setEditing(item.id)
    setForm({ tag: item.tag||'', title: item.title||'', description: item.description||'', cta_label: item.cta_label||'', cta_link: item.cta_link||'', badge: item.badge||'', badge_label: item.badge_label||'', highlight: !!item.highlight, image: item.image||'' })
    setShowForm(true)
  }

  function cancelEdit() { setEditing(null); setForm(EMPTY_PRODUCT); setShowForm(false) }
  const set = (f) => (e) => setForm({ ...form, [f]: e.target.value })

  async function handleUpload(e, field) {
    const file = e.target.files?.[0]; if (!file) return; e.target.value = ''
    setUploading(true)
    try {
      const fd = new FormData(); fd.append('image', file)
      const res = await fetch('/api/upload', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: fd })
      const data = await res.json(); if (!res.ok) throw new Error(data.error)
      setForm(prev => ({ ...prev, [field]: data.url }))
    } catch (err) { alert('Erro no upload: ' + err.message) }
    finally { setUploading(false) }
  }

  async function move(id, dir) {
    const idx = items.findIndex(i => i.id === id)
    const newItems = [...items]
    const [item] = newItems.splice(idx, 1)
    newItems.splice(idx + dir, 0, item)
    setItems(newItems)
    await fetch('/api/products-reorder', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ ids: newItems.map(i => i.id) }) })
  }

  return (
    <>
      {!showForm && (
        <button onClick={() => { setEditing(null); setForm(EMPTY_PRODUCT); setShowForm(true) }} style={{ ...btnGold, marginBottom: '1.5rem', width: '100%', padding: '0.8rem' }}>
          + Novo Produto
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSave} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <p style={{ ...subLabel, margin: 0 }}>{editing ? 'Editar produto' : 'Novo produto'}</p>
            <button type="button" onClick={cancelEdit} style={{ ...btnAction, fontSize: '1.1rem', color: '#6a5a48' }}>&#10005;</button>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ flex: 1 }}><label style={labelStyle}>Tag / Categoria</label><input placeholder="Ex: Digital, Desafio..." value={form.tag} onChange={set('tag')} style={inputStyle} /></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '1.2rem' }}>
              <label style={{ ...labelStyle, margin: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <input type="checkbox" checked={form.highlight} onChange={e => setForm({ ...form, highlight: e.target.checked })} style={{ accentColor: '#c9a84e' }} />
                <span style={{ fontSize: '0.65rem', color: '#c9a84e' }}>Destaque</span>
              </label>
            </div>
          </div>

          <div style={{ marginBottom: '0.75rem' }}><label style={labelStyle}>Título do produto *</label><input placeholder="Ex: POTÊNCIA EMPRESARIAL" value={form.title} onChange={set('title')} required style={inputStyle} /></div>

          <div style={{ marginBottom: '0.75rem' }}><label style={labelStyle}>Descrição</label><textarea placeholder="Descreva o produto, benefícios..." value={form.description} onChange={set('description')} rows={3} style={{ ...inputStyle, resize: 'vertical' }} /></div>

          <div style={{ marginBottom: '0.75rem' }}>
            <label style={labelStyle}>Imagem de fundo <span style={{ color: '#4a3f35', fontWeight: 400, textTransform: 'none', letterSpacing: 'normal' }}>— Recomendado: 1200 x 400px</span></label>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <input placeholder="URL — https://..." value={form.image} onChange={set('image')} style={{ ...inputStyle, flex: 1 }} />
              <span style={{ fontSize: '0.65rem', color: '#4a3f35', flexShrink: 0 }}>ou</span>
              <label style={uploadBtnStyle}>{uploading ? 'Enviando...' : 'Upload'}<input type="file" accept="image/*" style={{ display: 'none' }} disabled={uploading} onChange={e => handleUpload(e, 'image')} /></label>
            </div>
            {form.image && <div style={{ marginTop: '0.5rem', borderRadius: '0.4rem', overflow: 'hidden', border: '1px solid #2a2218', maxHeight: '100px' }}><img src={form.image} alt="Preview" style={{ width: '100%', display: 'block', objectFit: 'cover', maxHeight: '100px' }} /></div>}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ flex: '0 0 100px' }}><label style={labelStyle}>Badge</label><input placeholder="Ex: 5M" value={form.badge} onChange={set('badge')} style={inputStyle} /></div>
            <div style={{ flex: 1 }}><label style={labelStyle}>Label do badge</label><input placeholder="Ex: faturamento" value={form.badge_label} onChange={set('badge_label')} style={inputStyle} /></div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ flex: 1 }}><label style={labelStyle}>Texto do botão</label><input placeholder="Ex: Agende uma conversa" value={form.cta_label} onChange={set('cta_label')} style={inputStyle} /></div>
            <div style={{ flex: 1 }}><label style={labelStyle}>Link do botão</label><input placeholder="https://..." value={form.cta_link} onChange={set('cta_link')} style={inputStyle} /></div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="submit" style={{ ...btnGold, flex: 1 }}>{editing ? 'Salvar alterações' : 'Criar produto'}</button>
            <button type="button" onClick={cancelEdit} style={btnCancel}>Cancelar</button>
          </div>
        </form>
      )}

      <div style={cardStyle}>
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #2a2218', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ ...subLabel, margin: 0 }}>Produtos cadastrados</p>
          <span style={{ fontSize: '0.7rem', color: '#6a5a48' }}>{items.length} {items.length === 1 ? 'item' : 'itens'}</span>
        </div>
        {loading ? <p style={emptyText}>Carregando...</p> : items.length === 0 ? <p style={emptyText}>Nenhum produto cadastrado.</p> : items.map((item, idx) => (
          <div key={item.id} style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #1a1815' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <button disabled={idx === 0} onClick={() => move(item.id, -1)} style={{ ...btnAction, fontSize: '0.7rem', opacity: idx === 0 ? 0.3 : 1, padding: '0 0.3rem' }}>&#9650;</button>
                <button disabled={idx === items.length - 1} onClick={() => move(item.id, 1)} style={{ ...btnAction, fontSize: '0.7rem', opacity: idx === items.length - 1 ? 0.3 : 1, padding: '0 0.3rem' }}>&#9660;</button>
              </div>
              {item.highlight ? <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c9a84e', flexShrink: 0 }} /> : null}
              <span style={{ flex: 1, fontSize: '0.85rem', color: '#f0ede6', fontWeight: 500 }}>{item.title}</span>
              <button onClick={() => startEdit(item)} title="Editar" style={btnAction}>&#9998;</button>
              <button onClick={() => handleDelete(item.id)} title="Remover" style={{ ...btnAction, color: '#e05555' }}>&#10005;</button>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.4rem', flexWrap: 'wrap', paddingLeft: '1.8rem' }}>
              {item.tag && <span style={metaStyle}>{item.tag}</span>}
              {item.badge && <span style={metaStyle}>{item.badge} {item.badge_label}</span>}
              {item.cta_label && <span style={metaStyle}>&#128279; {item.cta_label}</span>}
              {item.highlight ? <span style={{ ...metaStyle, color: '#c9a84e' }}>&#9733; Destaque</span> : null}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

/* ═══════════════════════════════════════
   SIDEBARS TAB (Movimentos + Solutions)
   ═══════════════════════════════════════ */
function SidebarsTab({ token }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SidebarSection
        token={token}
        title="Movimentos"
        subtitle="Cards da coluna esquerda"
        endpoint="movimentos"
        fields={['label', 'description', 'href']}
        labels={{ label: 'Nome *', description: 'Descrição', href: 'Link de redirecionamento' }}
        placeholders={{ label: 'Ex: Empreenda Jovem', description: 'Breve descrição', href: 'https://...' }}
      />
      <SidebarSection
        token={token}
        title="Solutions"
        subtitle="Lista da coluna direita"
        endpoint="solutions"
        fields={['label', 'href']}
        labels={{ label: 'Nome *', href: 'Link de redirecionamento' }}
        placeholders={{ label: 'Ex: Motor Viral', href: 'https://...' }}
      />
    </div>
  )
}

function SidebarSection({ token, title, subtitle, endpoint, fields, labels, placeholders }) {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)

  const emptyForm = Object.fromEntries(fields.map(f => [f, '']))

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    const res = await fetch(`/api/${endpoint}`)
    setItems(await res.json())
    setLoading(false)
  }

  async function handleSave(e) {
    e.preventDefault()
    const url = editing ? `/api/${endpoint}/${editing}` : `/api/${endpoint}`
    await fetch(url, { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(form) })
    setForm(emptyForm); setEditing(null); setShowForm(false); load()
  }

  async function handleDelete(id) {
    if (!confirm('Remover este item?')) return
    await fetch(`/api/${endpoint}/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    load()
  }

  function startEdit(item) {
    setEditing(item.id)
    setForm(Object.fromEntries(fields.map(f => [f, item[f] || ''])))
    setShowForm(true)
  }

  function cancelEdit() { setEditing(null); setForm(emptyForm); setShowForm(false) }

  async function move(id, dir) {
    const idx = items.findIndex(i => i.id === id)
    const arr = [...items]; const [it] = arr.splice(idx, 1); arr.splice(idx + dir, 0, it)
    setItems(arr)
    await fetch(`/api/${endpoint}-reorder`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ ids: arr.map(i => i.id) }) })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div>
          <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1rem', fontWeight: 700, color: '#c9a84e', margin: 0 }}>{title}</p>
          <p style={{ ...subLabel, margin: '0.2rem 0 0' }}>{subtitle}</p>
        </div>
        {!showForm && (
          <button onClick={() => { setEditing(null); setForm(emptyForm); setShowForm(true) }} style={{ ...btnGold, fontSize: '0.75rem', padding: '0.5rem 1rem' }}>+ Novo</button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSave} style={{ ...cardStyle, marginBottom: '0.75rem' }}>
          <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {fields.map(f => (
              <div key={f}>
                <label style={labelStyle}>{labels[f]}</label>
                <input placeholder={placeholders[f]} value={form[f] || ''} onChange={e => setForm({ ...form, [f]: e.target.value })} required={f === 'label'} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button type="submit" style={{ ...btnGold, flex: 1 }}>{editing ? 'Salvar' : 'Adicionar'}</button>
              <button type="button" onClick={cancelEdit} style={btnCancel}>Cancelar</button>
            </div>
          </div>
        </form>
      )}

      <div style={cardStyle}>
        {loading ? <p style={emptyText}>Carregando...</p> : items.length === 0 ? <p style={emptyText}>Nenhum item.</p> : items.map((item, idx) => (
          <div key={item.id} style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid #1a1815', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <button disabled={idx === 0} onClick={() => move(item.id, -1)} style={{ ...btnAction, fontSize: '0.7rem', opacity: idx === 0 ? 0.3 : 1, padding: '0 0.3rem' }}>&#9650;</button>
              <button disabled={idx === items.length - 1} onClick={() => move(item.id, 1)} style={{ ...btnAction, fontSize: '0.7rem', opacity: idx === items.length - 1 ? 0.3 : 1, padding: '0 0.3rem' }}>&#9660;</button>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span style={{ fontSize: '0.85rem', color: '#f0ede6', fontWeight: 500 }}>{item.label}</span>
              {item.href && item.href !== '#' && <span style={{ ...metaStyle, display: 'block', marginTop: '0.15rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>&#128279; {item.href}</span>}
              {(!item.href || item.href === '#') && <span style={{ ...metaStyle, display: 'block', marginTop: '0.15rem' }}>Sem link</span>}
            </div>
            <button onClick={() => startEdit(item)} title="Editar" style={btnAction}>&#9998;</button>
            <button onClick={() => handleDelete(item.id)} title="Remover" style={{ ...btnAction, color: '#e05555' }}>&#10005;</button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═══ Shared styles ═══ */

const cardStyle = { background: '#151210', border: '1px solid #2a2218', borderRadius: '0.75rem', overflow: 'hidden', marginBottom: '1.5rem', padding: 0 }
const subLabel = { fontSize: '0.7rem', color: '#6a5a48', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0.3rem 0 0' }
const labelStyle = { display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', color: '#6a5a48', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.3rem' }
const inputStyle = { width: '100%', padding: '0.6rem 0.75rem', background: '#0c0a07', border: '1px solid #2a2218', borderRadius: '0.4rem', color: '#f0ede6', fontFamily: 'Inter, sans-serif', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }
const btnGold = { padding: '0.65rem 1.25rem', background: 'linear-gradient(135deg, #c9a84e, #a8872e)', color: '#0c0a07', border: 'none', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }
const btnCancel = { padding: '0.65rem 1rem', background: 'transparent', color: '#b0a090', border: '1px solid #2a2218', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', cursor: 'pointer' }
const btnOutline = { padding: '0.5rem 1rem', fontSize: '0.75rem', color: '#b0a090', border: '1px solid #2a2218', borderRadius: '0.4rem', textDecoration: 'none', fontFamily: 'Inter, sans-serif' }
const btnDanger = { padding: '0.5rem 1rem', fontSize: '0.75rem', color: '#e05555', background: 'transparent', border: '1px solid rgba(220,50,50,0.3)', borderRadius: '0.4rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }
const btnAction = { background: 'transparent', border: 'none', color: '#6a5a48', fontSize: '0.95rem', cursor: 'pointer', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }
const uploadBtnStyle = { padding: '0.6rem 1rem', background: '#1a1815', border: '1px solid #2a2218', borderRadius: '0.4rem', fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#b0a090', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }
const metaStyle = { fontSize: '0.7rem', color: '#4a3f35' }
const emptyText = { padding: '2rem', textAlign: 'center', color: '#6a5a48', fontSize: '0.85rem' }
