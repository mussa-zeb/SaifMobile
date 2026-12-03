import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ImageOff, ShieldCheck, Truck, Phone, MapPin, Battery, CheckCircle2, AlertCircle, Package, Heart } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { api } from '../api'
import { CURRENCY, WHATSAPP_NUMBER, SHOP_NAME } from '../config'
import { STORE } from '../content/store'
import { isFavorite, toggleFavorite } from '../utils/favorites'
import { optimizeImage } from '../lib/images'
import Seo from '../components/Seo'
import { PAD, pageWrap, btnSolid, btnLight, eyebrow, emptyState } from '../components/ui/styles'

const labels = { mobile: 'Mobile', perfume: 'Perfume', headphone: 'Audio' }

export default function ItemDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')
  const [activeImage, setActiveImage] = useState('')
  const [imgError, setImgError] = useState(false)
  const [fav, setFav] = useState(false)

  useEffect(() => {
    let alive = true
    api.getProduct(id).then((data) => {
      if (!alive) return
      setProduct(data)
      setError('')
      setActiveImage(data.images?.[0] || data.image || '')
      setImgError(false)
      setFav(isFavorite(data._id))
    }).catch((e) => { if (alive) setError(e.message) })
    return () => { alive = false }
  }, [id])

  const galleryImages = useMemo(
    () => (product?.images?.length > 0 ? product.images : product?.image ? [product.image] : []),
    [product]
  )

  const jsonLd = useMemo(() => product && ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || undefined,
    image: galleryImages,
    color: product.color || undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: Number(product.listedPrice),
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }), [product, galleryImages])

  if (error) return (
    <div className={pageWrap} data-theme="light"><div className={`mx-auto mt-28 max-w-3xl ${PAD}`}><div className={emptyState}>
      <h3>Product unavailable</h3><p>{error}</p><Link to="/shop" className={btnSolid}>Back to shop</Link>
    </div></div></div>
  )
  if (!product) return <div className={pageWrap} data-theme="light"><div className={`mx-auto grid max-w-[82rem] gap-8 pt-32 lg:grid-cols-[1.05fr_1fr] ${PAD}`} aria-busy="true"><div className="skeleton aspect-square rounded-[1.6rem]" /><div className="grid content-start gap-4"><div className="skeleton h-4 w-1/3 rounded" /><div className="skeleton h-10 w-4/5 rounded" /><div className="skeleton h-8 w-1/3 rounded" /></div></div></div>

  const isOut = product.stock < 1
  const waText = encodeURIComponent(`Hello ${SHOP_NAME}, I'm interested in "${product.name}" (${CURRENCY} ${product.listedPrice}). Is it available?`)

  const toggleFav = () => setFav(toggleFavorite(product._id))

  return (
    <div className={pageWrap} data-theme="light">
      <Seo title={product.name} description={product.description?.slice(0, 155) || `${product.name} at ${SHOP_NAME}. ${CURRENCY} ${Number(product.listedPrice).toLocaleString()}.`} image={galleryImages[0]} jsonLd={jsonLd} />

      <div className={`mx-auto max-w-[82rem] pb-24 pt-28 ${PAD}`}>
        <nav className="mb-2 flex flex-wrap gap-2 text-[.8rem] text-text-muted [&_a:hover]:text-brand [&_[aria-current]]:font-medium [&_[aria-current]]:text-text-primary" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span>
          <Link to="/shop">Shop</Link><span>/</span>
          <Link to={`/shop?category=${product.category}`}>{labels[product.category] || product.category}</Link><span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <Link to="/shop" className="mb-5 mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-brand"><ArrowLeft className="h-4 w-4" /> Back to shop</Link>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <div className="group relative grid aspect-square place-items-center overflow-hidden rounded-[1.6rem] border border-border bg-surface">
              {activeImage && !imgError ? (
                <img src={optimizeImage(activeImage, 1200)} alt={product.name} onError={() => setImgError(true)} className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-105 md:p-10" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-text-muted"><ImageOff className="h-14 w-14" /><span>No image available</span></div>
              )}
              <span className="absolute left-4 top-4 rounded-full bg-dark px-3 py-1.5 text-[.72rem] font-bold uppercase tracking-wider text-text-light">{labels[product.category] || product.category}</span>
            </div>
            {galleryImages.length > 1 && (
              <div className="mt-3.5 flex snap-x gap-3 overflow-x-auto pb-1" role="group" aria-label="Product images">
                {galleryImages.map((img, idx) => (
                  <button key={img} type="button" aria-label={`Show image ${idx + 1}`} aria-pressed={activeImage === img}
                    onClick={() => { setActiveImage(img); setImgError(false) }}
                    className={`h-[4.6rem] w-[4.6rem] flex-none snap-start overflow-hidden rounded-[.9rem] border-2 bg-surface transition hover:border-brand ${activeImage === img ? 'border-brand' : 'border-border'}`}>
                    <img className="h-full w-full object-cover" src={optimizeImage(img, 200)} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className={`${eyebrow} !mb-0`}>{labels[product.category] || product.category}</span>
              <button type="button" onClick={toggleFav} aria-pressed={fav} aria-label={fav ? 'Remove from favorites' : 'Save to favorites'} className={`grid h-11 w-11 place-items-center rounded-full border bg-surface transition hover:scale-110 ${fav ? 'border-[#f1c4c2] text-[#d1332f]' : 'border-border text-text-muted'}`}>
                <Heart className="h-5 w-5" fill={fav ? 'currentColor' : 'none'} />
              </button>
            </div>
            <h1 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] tracking-[-0.035em]">{product.name}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <p className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold text-brand">{CURRENCY} {Number(product.listedPrice).toLocaleString()}</p>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[.8rem] font-bold ${isOut ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'}`}>
                {isOut ? <AlertCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                {isOut ? 'Out of stock' : 'In stock'}
              </span>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 rounded-[1.2rem] border border-border bg-surface p-5 [&_dd]:font-semibold [&_dd]:text-text-primary [&_dt]:mb-0.5 [&_dt]:text-xs [&_dt]:text-text-muted">
              <div><dt>{product.category === 'perfume' ? 'Bottle size' : 'Color'}</dt><dd>{product.color || 'Standard'}</dd></div>
              <div><dt>Category</dt><dd>{labels[product.category] || product.category}</dd></div>
              {product.category === 'mobile' && product.ptaStatus && <div><dt>PTA status</dt><dd className="text-brand">{product.ptaStatus}</dd></div>}
              {product.category === 'mobile' && product.batteryHealth && <div><dt>Battery health</dt><dd className="flex items-center gap-1 text-success"><Battery className="h-4 w-4" /> {product.batteryHealth}</dd></div>}
              <div><dt>Availability</dt><dd>{product.stock} {product.stock === 1 ? 'unit' : 'units'}</dd></div>
            </dl>

            {product.description && (
              <div className="mt-6"><h2 className="mb-2 text-lg">Description</h2><p className="whitespace-pre-line leading-relaxed text-text-secondary">{product.description}</p></div>
            )}

            <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 [&_li]:flex [&_li]:flex-col [&_li]:items-center [&_li]:gap-1.5 [&_li]:rounded-2xl [&_li]:border [&_li]:border-border [&_li]:bg-surface [&_li]:px-1 [&_li]:py-3.5 [&_li]:text-center [&_li]:text-[.68rem] [&_li]:font-bold [&_li]:uppercase [&_li]:tracking-wide [&_li]:text-text-primary [&_svg]:text-brand">
              <li><ShieldCheck className="h-5 w-5" />100% authentic</li>
              <li><Package className="h-5 w-5" />Verified quality</li>
              <li><Truck className="h-5 w-5" />Fast delivery</li>
              <li><MapPin className="h-5 w-5" />In-store pickup</li>
            </ul>

            <div className="mt-7 flex flex-col gap-3 max-lg:sticky max-lg:bottom-[calc(.8rem+env(safe-area-inset-bottom))] max-lg:z-[5] max-lg:rounded-[1.2rem] max-lg:border max-lg:border-border max-lg:bg-base/90 max-lg:p-2.5 max-lg:backdrop-blur-md">
              {WHATSAPP_NUMBER && !isOut && (
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1fa855] px-6 py-4 text-[.95rem] font-semibold text-white transition hover:bg-[#178a45]"><FaWhatsapp className="h-5 w-5" /> Order on WhatsApp</a>
              )}
              {WHATSAPP_NUMBER && isOut && (
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello ${SHOP_NAME}, I'm looking for "${product.name}". It's out of stock online, do you have it in store?`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-dark px-6 py-4 text-[.95rem] font-semibold text-white"><FaWhatsapp className="h-5 w-5" /> Ask for restock</a>
              )}
              <a href={STORE.phoneHref} className={`${btnLight} !rounded-2xl !py-4`}><Phone className="h-5 w-5" /> Call us to order</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
