// Resolve backend-served uploads from a separately hosted frontend (e.g. Vercel + Render).
// VITE_API_URL is the backend origin, optionally ending in /api.
export function resolveImageUrl(imagePath) {
  if (!imagePath || typeof imagePath !== 'string') return ''
  if (/^(https?:)?\/\//i.test(imagePath) || imagePath.startsWith('data:') || imagePath.startsWith('blob:')) {
    return imagePath
  }

  const apiOrigin = (import.meta.env.VITE_API_URL || '')
    .replace(/\/api\/?$/, '')
    .replace(/\/$/, '')

  return apiOrigin ? new URL(imagePath, `${apiOrigin}/`).toString() : imagePath
}
