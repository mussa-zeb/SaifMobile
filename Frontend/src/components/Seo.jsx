import { useEffect } from 'react'
import { SHOP_NAME } from '../config'

function setMeta(selector, attr, value, create) {
  let el = document.head.querySelector(selector)
  if (!el && create) { el = document.createElement('meta'); Object.entries(create).forEach(([k, v]) => el.setAttribute(k, v)); document.head.appendChild(el) }
  if (el) el.setAttribute(attr, value)
}

/** Lightweight per-page <title> / meta description / Open Graph (no extra dependency). */
export default function Seo({ title, description, image, jsonLd }) {
  useEffect(() => {
    const full = title ? `${title} | ${SHOP_NAME}` : SHOP_NAME
    document.title = full
    if (description) {
      setMeta('meta[name="description"]', 'content', description, { name: 'description' })
      setMeta('meta[property="og:description"]', 'content', description, { property: 'og:description' })
    }
    setMeta('meta[property="og:title"]', 'content', full, { property: 'og:title' })
    setMeta('meta[property="og:type"]', 'content', 'website', { property: 'og:type' })
    if (image) setMeta('meta[property="og:image"]', 'content', image, { property: 'og:image' })

    let script
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.text = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => { script?.remove() }
  }, [title, description, image, jsonLd])
  return null
}
