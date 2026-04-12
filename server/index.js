import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { upload, processAndUpload } from './upload.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = 3001
const JWT_SECRET = 'fd-site-secret-key-2026'

// Database setup
const db = new Database(join(__dirname, 'agenda.db'))
db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tag TEXT DEFAULT '',
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    cta_label TEXT DEFAULT '',
    cta_link TEXT DEFAULT '',
    badge TEXT DEFAULT '',
    badge_label TEXT DEFAULT '',
    highlight INTEGER DEFAULT 0,
    image TEXT DEFAULT '',
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS movimentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT NOT NULL,
    description TEXT DEFAULT '',
    href TEXT DEFAULT '#',
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS solutions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT NOT NULL,
    href TEXT DEFAULT '#',
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS agenda (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    label TEXT NOT NULL,
    slug TEXT,
    description TEXT DEFAULT '',
    time TEXT DEFAULT '',
    location TEXT DEFAULT '',
    cta_text TEXT DEFAULT '',
    cta_link TEXT DEFAULT '',
    image TEXT DEFAULT '',
    external_url TEXT DEFAULT '',
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );
`)

// Migration: add new columns to products if they don't exist
const prodCols = db.prepare("PRAGMA table_info(products)").all().map(c => c.name)
if (!prodCols.includes('image')) db.exec("ALTER TABLE products ADD COLUMN image TEXT DEFAULT ''")

// Migration: add new columns if they don't exist (for existing DBs)
const cols = db.prepare("PRAGMA table_info(agenda)").all().map(c => c.name)
const migrations = [
  ['slug', "ALTER TABLE agenda ADD COLUMN slug TEXT"],
  ['description', "ALTER TABLE agenda ADD COLUMN description TEXT DEFAULT ''"],
  ['time', "ALTER TABLE agenda ADD COLUMN time TEXT DEFAULT ''"],
  ['location', "ALTER TABLE agenda ADD COLUMN location TEXT DEFAULT ''"],
  ['cta_text', "ALTER TABLE agenda ADD COLUMN cta_text TEXT DEFAULT ''"],
  ['cta_link', "ALTER TABLE agenda ADD COLUMN cta_link TEXT DEFAULT ''"],
  ['image', "ALTER TABLE agenda ADD COLUMN image TEXT DEFAULT ''"],
  ['external_url', "ALTER TABLE agenda ADD COLUMN external_url TEXT DEFAULT ''"],
]
for (const [col, sql] of migrations) {
  if (!cols.includes(col)) db.exec(sql)
}

// Helper: generate slug from label
function toSlug(text) {
  return text
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// Ensure all existing rows have slugs
const noSlug = db.prepare("SELECT id, label FROM agenda WHERE slug IS NULL OR slug = ''").all()
for (const row of noSlug) {
  db.prepare("UPDATE agenda SET slug = ? WHERE id = ?").run(toSlug(row.label), row.id)
}

// Seed admin user if not exists
const adminExists = db.prepare('SELECT id FROM admin WHERE email = ?').get('felipetech.d@gmail.com')
if (!adminExists) {
  const hash = bcrypt.hashSync('@Felipe1234', 10)
  db.prepare('INSERT INTO admin (email, password) VALUES (?, ?)').run('felipetech.d@gmail.com', hash)
}

// Seed agenda if empty
const agendaCount = db.prepare('SELECT COUNT(*) as count FROM agenda').get()
if (agendaCount.count === 0) {
  const insert = db.prepare('INSERT INTO agenda (date, label, slug, description, time, location, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)')
  insert.run('12/04', 'Aula Zoom', 'aula-zoom', 'Aula exclusiva ao vivo via Zoom com Felipe Damasceno. Conteúdo prático sobre gestão e estratégia empresarial.', '20:00', 'Online - Zoom', 1)
  insert.run('15/04', 'Imersão VND', 'imersao-vnd', 'Imersão completa no método Vendas de Novo Nível. Dois dias intensivos de transformação comercial.', '09:00', 'São Paulo - SP', 2)
  insert.run('23/04', 'Mentoria Israel', 'mentoria-israel', 'Mentoria internacional com imersão em Israel. Experiência única de aprendizado e networking global.', '08:00', 'Tel Aviv, Israel', 3)
}

// Seed movimentos if empty
const movCount = db.prepare('SELECT COUNT(*) as count FROM movimentos').get()
if (movCount.count === 0) {
  const ins = db.prepare('INSERT INTO movimentos (label, description, href, sort_order) VALUES (?, ?, ?, ?)')
  ins.run('Empreenda Jovem', 'Programa para jovens empreendedores', '#', 1)
  ins.run('VND na Prática', 'Você no Digital aplicado', '#', 2)
  ins.run('DNA do Reino', 'Negócios com propósito', '#', 3)
}

// Seed solutions if empty
const solCount = db.prepare('SELECT COUNT(*) as count FROM solutions').get()
if (solCount.count === 0) {
  const ins = db.prepare('INSERT INTO solutions (label, href, sort_order) VALUES (?, ?, ?)')
  ins.run('Bora Oficial', '#', 1)
  ins.run('Motor Viral', '#', 2)
  ins.run('Zuke', '#', 3)
  ins.run('D360', '#', 4)
}

// Seed products if empty
const prodCount = db.prepare('SELECT COUNT(*) as count FROM products').get()
if (prodCount.count === 0) {
  const ins = db.prepare('INSERT INTO products (tag, title, description, cta_label, cta_link, badge, badge_label, highlight, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
  ins.run('Braço Educacional', 'POTÊNCIA EMPRESARIAL', 'Construa um braço educacional no seu negócio capaz de aumentar seu faturamento em 5M no primeiro ano.', '', '', '5M', 'faturamento', 0, 1)
  ins.run('Digital', 'VOCÊ NO DIGITAL', 'Transforme seu conhecimento em sistemas e produtos que vendem no digital gerando recorrência e mais um braço de faturamento.', 'Agende uma conversa', '#', '', '', 1, 2)
  ins.run('Desafio', 'DESAFIO VND', 'Descubra como construir autoridade e vendas no digital através do Mkt de Autenticidade, sem ter que ficar postando conteúdos toda hora e nem precisar investir muito com tráfego pago.', '', '', '', '', 0, 3)
}

// Middleware
app.use(cors())
app.use(express.json())

// Auth middleware
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'Token obrigatório' })
  try {
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Token inválido' })
  }
}

// === PUBLIC ROUTES ===

// Get agenda list (public)
app.get('/api/agenda', (req, res) => {
  const items = db.prepare('SELECT id, date, label, slug, external_url FROM agenda ORDER BY sort_order ASC, id ASC').all()
  res.json(items)
})

// Get single event by slug (public)
app.get('/api/agenda/:slug', (req, res) => {
  const item = db.prepare('SELECT * FROM agenda WHERE slug = ?').get(req.params.slug)
  if (!item) return res.status(404).json({ error: 'Evento não encontrado' })
  res.json(item)
})

// === AUTH ROUTES ===

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body
  const user = db.prepare('SELECT * FROM admin WHERE email = ?').get(email)
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Credenciais inválidas' })
  }
  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' })
  res.json({ token, email: user.email })
})

// Verify token
app.get('/api/me', auth, (req, res) => {
  res.json({ email: req.user.email })
})

// === PROTECTED ROUTES ===

// Get all agenda items with full details (admin)
app.get('/api/admin/agenda', auth, (req, res) => {
  const items = db.prepare('SELECT * FROM agenda ORDER BY sort_order ASC, id ASC').all()
  res.json(items)
})

// Create agenda item
app.post('/api/agenda', auth, (req, res) => {
  const { date, label, description, time, location, cta_text, cta_link, image, external_url } = req.body
  if (!date || !label) return res.status(400).json({ error: 'Data e evento são obrigatórios' })
  const slug = toSlug(label)
  const maxOrder = db.prepare('SELECT MAX(sort_order) as max FROM agenda').get()
  const sort_order = (maxOrder.max || 0) + 1
  const result = db.prepare(
    'INSERT INTO agenda (date, label, slug, description, time, location, cta_text, cta_link, image, external_url, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(date, label, slug, description || '', time || '', location || '', cta_text || '', cta_link || '', image || '', external_url || '', sort_order)
  const item = db.prepare('SELECT * FROM agenda WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json(item)
})

// Update agenda item
app.put('/api/agenda/:id', auth, (req, res) => {
  const { date, label, description, time, location, cta_text, cta_link, image, external_url } = req.body
  if (!date || !label) return res.status(400).json({ error: 'Data e evento são obrigatórios' })
  const existing = db.prepare('SELECT id FROM agenda WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Item não encontrado' })
  const slug = toSlug(label)
  db.prepare(
    'UPDATE agenda SET date = ?, label = ?, slug = ?, description = ?, time = ?, location = ?, cta_text = ?, cta_link = ?, image = ?, external_url = ? WHERE id = ?'
  ).run(date, label, slug, description || '', time || '', location || '', cta_text || '', cta_link || '', image || '', external_url || '', req.params.id)
  const item = db.prepare('SELECT * FROM agenda WHERE id = ?').get(req.params.id)
  res.json(item)
})

// Delete agenda item
app.delete('/api/agenda/:id', auth, (req, res) => {
  const existing = db.prepare('SELECT id FROM agenda WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Item não encontrado' })
  db.prepare('DELETE FROM agenda WHERE id = ?').run(req.params.id)
  res.json({ success: true })
})

// Reorder agenda
app.put('/api/agenda-reorder', auth, (req, res) => {
  const { ids } = req.body
  if (!Array.isArray(ids)) return res.status(400).json({ error: 'Array de IDs obrigatório' })
  const update = db.prepare('UPDATE agenda SET sort_order = ? WHERE id = ?')
  const reorder = db.transaction((ids) => {
    ids.forEach((id, index) => update.run(index + 1, id))
  })
  reorder(ids)
  const items = db.prepare('SELECT id, date, label, slug, external_url FROM agenda ORDER BY sort_order ASC').all()
  res.json(items)
})

// === MOVIMENTOS ROUTES ===

app.get('/api/movimentos', (req, res) => {
  res.json(db.prepare('SELECT * FROM movimentos ORDER BY sort_order ASC, id ASC').all())
})

app.post('/api/movimentos', auth, (req, res) => {
  const { label, description, href } = req.body
  if (!label) return res.status(400).json({ error: 'Nome é obrigatório' })
  const max = db.prepare('SELECT MAX(sort_order) as max FROM movimentos').get()
  const result = db.prepare('INSERT INTO movimentos (label, description, href, sort_order) VALUES (?, ?, ?, ?)').run(label, description || '', href || '#', (max.max || 0) + 1)
  res.status(201).json(db.prepare('SELECT * FROM movimentos WHERE id = ?').get(result.lastInsertRowid))
})

app.put('/api/movimentos/:id', auth, (req, res) => {
  const { label, description, href } = req.body
  if (!label) return res.status(400).json({ error: 'Nome é obrigatório' })
  if (!db.prepare('SELECT id FROM movimentos WHERE id = ?').get(req.params.id)) return res.status(404).json({ error: 'Não encontrado' })
  db.prepare('UPDATE movimentos SET label = ?, description = ?, href = ? WHERE id = ?').run(label, description || '', href || '#', req.params.id)
  res.json(db.prepare('SELECT * FROM movimentos WHERE id = ?').get(req.params.id))
})

app.delete('/api/movimentos/:id', auth, (req, res) => {
  if (!db.prepare('SELECT id FROM movimentos WHERE id = ?').get(req.params.id)) return res.status(404).json({ error: 'Não encontrado' })
  db.prepare('DELETE FROM movimentos WHERE id = ?').run(req.params.id)
  res.json({ success: true })
})

app.put('/api/movimentos-reorder', auth, (req, res) => {
  const { ids } = req.body
  const update = db.prepare('UPDATE movimentos SET sort_order = ? WHERE id = ?')
  db.transaction(() => ids.forEach((id, i) => update.run(i + 1, id)))()
  res.json(db.prepare('SELECT * FROM movimentos ORDER BY sort_order ASC').all())
})

// === SOLUTIONS ROUTES ===

app.get('/api/solutions', (req, res) => {
  res.json(db.prepare('SELECT * FROM solutions ORDER BY sort_order ASC, id ASC').all())
})

app.post('/api/solutions', auth, (req, res) => {
  const { label, href } = req.body
  if (!label) return res.status(400).json({ error: 'Nome é obrigatório' })
  const max = db.prepare('SELECT MAX(sort_order) as max FROM solutions').get()
  const result = db.prepare('INSERT INTO solutions (label, href, sort_order) VALUES (?, ?, ?)').run(label, href || '#', (max.max || 0) + 1)
  res.status(201).json(db.prepare('SELECT * FROM solutions WHERE id = ?').get(result.lastInsertRowid))
})

app.put('/api/solutions/:id', auth, (req, res) => {
  const { label, href } = req.body
  if (!label) return res.status(400).json({ error: 'Nome é obrigatório' })
  if (!db.prepare('SELECT id FROM solutions WHERE id = ?').get(req.params.id)) return res.status(404).json({ error: 'Não encontrado' })
  db.prepare('UPDATE solutions SET label = ?, href = ? WHERE id = ?').run(label, href || '#', req.params.id)
  res.json(db.prepare('SELECT * FROM solutions WHERE id = ?').get(req.params.id))
})

app.delete('/api/solutions/:id', auth, (req, res) => {
  if (!db.prepare('SELECT id FROM solutions WHERE id = ?').get(req.params.id)) return res.status(404).json({ error: 'Não encontrado' })
  db.prepare('DELETE FROM solutions WHERE id = ?').run(req.params.id)
  res.json({ success: true })
})

app.put('/api/solutions-reorder', auth, (req, res) => {
  const { ids } = req.body
  const update = db.prepare('UPDATE solutions SET sort_order = ? WHERE id = ?')
  db.transaction(() => ids.forEach((id, i) => update.run(i + 1, id)))()
  res.json(db.prepare('SELECT * FROM solutions ORDER BY sort_order ASC').all())
})

// === PRODUCTS ROUTES ===

// Get products (public)
app.get('/api/products', (req, res) => {
  const items = db.prepare('SELECT * FROM products ORDER BY sort_order ASC, id ASC').all()
  res.json(items)
})

// Create product
app.post('/api/products', auth, (req, res) => {
  const { tag, title, description, cta_label, cta_link, badge, badge_label, highlight, image } = req.body
  if (!title) return res.status(400).json({ error: 'Título é obrigatório' })
  const maxOrder = db.prepare('SELECT MAX(sort_order) as max FROM products').get()
  const sort_order = (maxOrder.max || 0) + 1
  const result = db.prepare(
    'INSERT INTO products (tag, title, description, cta_label, cta_link, badge, badge_label, highlight, image, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(tag || '', title, description || '', cta_label || '', cta_link || '', badge || '', badge_label || '', highlight ? 1 : 0, image || '', sort_order)
  const item = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json(item)
})

// Update product
app.put('/api/products/:id', auth, (req, res) => {
  const { tag, title, description, cta_label, cta_link, badge, badge_label, highlight, image } = req.body
  if (!title) return res.status(400).json({ error: 'Título é obrigatório' })
  const existing = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Produto não encontrado' })
  db.prepare(
    'UPDATE products SET tag = ?, title = ?, description = ?, cta_label = ?, cta_link = ?, badge = ?, badge_label = ?, highlight = ?, image = ? WHERE id = ?'
  ).run(tag || '', title, description || '', cta_label || '', cta_link || '', badge || '', badge_label || '', highlight ? 1 : 0, image || '', req.params.id)
  const item = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  res.json(item)
})

// Delete product
app.delete('/api/products/:id', auth, (req, res) => {
  const existing = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Produto não encontrado' })
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id)
  res.json({ success: true })
})

// Reorder products
app.put('/api/products-reorder', auth, (req, res) => {
  const { ids } = req.body
  if (!Array.isArray(ids)) return res.status(400).json({ error: 'Array de IDs obrigatório' })
  const update = db.prepare('UPDATE products SET sort_order = ? WHERE id = ?')
  const reorder = db.transaction((ids) => {
    ids.forEach((id, index) => update.run(index + 1, id))
  })
  reorder(ids)
  const items = db.prepare('SELECT * FROM products ORDER BY sort_order ASC').all()
  res.json(items)
})

// Upload image
app.post('/api/upload', auth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Nenhuma imagem enviada' })
    const url = await processAndUpload(req.file)
    res.json({ url })
  } catch (err) {
    console.error('Upload error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`)
})
