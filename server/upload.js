import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import multer from 'multer'
import sharp from 'sharp'
import crypto from 'crypto'

const MAX_WIDTH = 1920
const MAX_HEIGHT = 1080
const QUALITY = 80

// Multer: keep in memory for processing
const storage = multer.memoryStorage()
export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max upload
  fileFilter(req, file, cb) {
    if (file.mimetype.startsWith('image/')) cb(null, true)
    else cb(new Error('Apenas imagens são permitidas'))
  },
})

// Lazy-init S3 client (only when first upload happens)
let s3 = null
function getS3() {
  if (s3) return s3
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
    throw new Error('Credenciais R2 não configuradas no .env')
  }
  s3 = new S3Client({
    region: 'auto',
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
    },
  })
  return s3
}

export async function processAndUpload(file) {
  // Resize with sharp
  let image = sharp(file.buffer)
  const meta = await image.metadata()

  // Only resize if larger than max dimensions
  if (meta.width > MAX_WIDTH || meta.height > MAX_HEIGHT) {
    image = image.resize(MAX_WIDTH, MAX_HEIGHT, { fit: 'inside', withoutEnlargement: true })
  }

  // Convert to webp for best compression
  const buffer = await image.webp({ quality: QUALITY }).toBuffer()

  // Generate unique filename
  const hash = crypto.randomBytes(8).toString('hex')
  const key = `uploads/${Date.now()}-${hash}.webp`

  // Upload to R2
  const client = getS3()
  await client.send(new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: 'image/webp',
  }))

  // Return public URL
  const publicUrl = process.env.R2_PUBLIC_URL.replace(/\/$/, '')
  return `${publicUrl}/${key}`
}
