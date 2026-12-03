/**
 * Cloudinary delivers originals by default (often multi-megabyte). Inserting
 * f_auto,q_auto,w_<n> asks for a right-sized, modern-format copy. Non-Cloudinary
 * URLs are returned untouched.
 */
export function optimizeImage(url, width = 800) {
  if (!url || typeof url !== 'string') return url
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url
  if (/\/upload\/[^/]*(f_auto|q_auto|w_\d+)/.test(url)) return url
  return url.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${width}/`)
}

export function imageSrcSet(url, widths = [400, 800, 1200]) {
  if (!url || !url.includes('res.cloudinary.com')) return undefined
  return widths.map((w) => `${optimizeImage(url, w)} ${w}w`).join(', ')
}
