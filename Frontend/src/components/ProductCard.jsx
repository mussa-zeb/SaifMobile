import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart } from 'lucide-react'
import { isFavorite, toggleFavorite } from '../utils/favorites'
import { optimizeImage, imageSrcSet } from '../lib/images'
import { CURRENCY } from '../config'

const CATEGORY_LABELS = { mobile: 'Mobile', perfume: 'Perfume', headphone: 'Accessory' }

export default function ProductCard({ product, onFavoriteChange, priority = false }) {
  const [fav, setFav] = useState(() => isFavorite(product._id))
  const [broken, setBroken] = useState(false)
  const image = product.image || (product.images && product.images[0])
  const inStock = Number(product.stock) > 0

  const handleFav = (e) => {
    e.preventDefault(); e.stopPropagation()
    const next = toggleFavorite(product._id)
    setFav(next)
    if (onFavoriteChange) onFavoriteChange(product._id, next)
  }

  return (
    <Link to={`/item/${product._id}`} className="group relative flex flex-col overflow-hidden rounded-[1.2rem] border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-[#d9ccb4] hover:shadow-[0_24px_40px_-26px_rgba(80,45,10,.45)]">
      <div className="relative aspect-square overflow-hidden bg-[#ece4d5]">
        {image && !broken ? (
          <img src={optimizeImage(image, 600)} srcSet={imageSrcSet(image, [320, 600, 900])} sizes="(min-width:1024px) 22vw, (min-width:640px) 30vw, 46vw"
            alt={product.name} loading={priority ? 'eager' : 'lazy'} decoding="async" onError={() => setBroken(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="grid h-full place-items-center font-display text-5xl font-extrabold text-text-muted">{product.name?.charAt(0)?.toUpperCase() || '?'}</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[0.64rem] font-bold uppercase tracking-widest text-text-secondary">{CATEGORY_LABELS[product.category] || product.category}</span>
        <button type="button" onClick={handleFav} aria-pressed={fav}
          aria-label={fav ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
          className={`absolute right-2.5 top-2.5 grid h-10 w-10 place-items-center rounded-full bg-surface/90 transition hover:scale-110 ${fav ? 'text-[#d1332f]' : 'text-text-secondary hover:text-text-primary'}`}>
          <Heart className="h-4 w-4" fill={fav ? 'currentColor' : 'none'} />
        </button>
        {!inStock && <div className="absolute inset-0 grid place-items-center bg-base/80 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary">Out of stock</div>}
      </div>
      <div className="flex flex-col gap-1 px-4 pb-4 pt-3.5">
        <h3 className="line-clamp-2 min-h-[2.6em] font-sans text-[0.95rem] font-semibold leading-snug tracking-normal text-text-primary">{product.name}</h3>
        <p className="truncate text-[0.78rem] text-text-muted">{product.color || product.ptaStatus || '\u00A0'}</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="font-display text-[1.08rem] font-bold text-brand">{CURRENCY} {Number(product.listedPrice || 0).toLocaleString()}</span>
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-dark text-text-light transition duration-300 [@media(hover:hover)]:translate-x-[-6px] [@media(hover:hover)]:translate-y-[6px] [@media(hover:hover)]:opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}
