import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { api } from '../api'
import ProductCard from '../components/ProductCard'
import ProductCardSkeleton from '../components/ProductCardSkeleton'
import PageHead from '../components/PageHead'
import Seo from '../components/Seo'
import { pageBody, pageWrap, btnSolid, pgrid, emptyState } from '../components/ui/styles'
import { getFavorites } from '../utils/favorites'

export default function Favorites() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const ids = getFavorites()
      if (!ids.length) { setProducts([]); return }
      const all = await api.getProducts({})
      const map = new Map((all || []).map((p) => [p._id, p]))
      setProducts(ids.map((id) => map.get(id)).filter(Boolean))
    } catch (err) {
      console.error('Failed to load favorites:', err)
      setError('Could not load your saved items. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [load])

  const handleFavoriteChange = (id, nowFav) => {
    if (!nowFav) setProducts((prev) => prev.filter((p) => p._id !== id))
  }

  return (
    <div className={pageWrap} data-theme="light">
      <Seo title="Saved items" description="Your saved products." />
      <PageHead eyebrow="Favorites" title="Saved items">
        {loading ? 'Loading your favorites…' : `${products.length} ${products.length === 1 ? 'item' : 'items'} saved for later`}
      </PageHead>

      <div className={pageBody}>
        {!loading && products.length > 0 && (
          <div className="mb-5 flex justify-between gap-4 text-sm text-text-muted"><span>Tap the heart on a card to remove it.</span><Link to="/shop" className="font-semibold text-brand underline underline-offset-4">Continue shopping</Link></div>
        )}
        {loading ? (
          <div className={pgrid} aria-busy="true">{Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}</div>
        ) : error ? (
          <div className={emptyState}>
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button type="button" className={btnSolid} onClick={load}>Try again</button>
          </div>
        ) : products.length === 0 ? (
          <div className={emptyState}>
            <Heart className="h-10 w-10 text-[#cdbfa6]" aria-hidden="true" />
            <h3>No saved items yet</h3>
            <p>Tap the heart on any product and it will show up here.</p>
            <Link to="/shop" className={btnSolid}>Browse the shop</Link>
          </div>
        ) : (
          <div className={pgrid}>
            {products.map((p) => <ProductCard key={p._id} product={p} onFavoriteChange={handleFavoriteChange} />)}
          </div>
        )}
      </div>
    </div>
  )
}
