import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { api } from '../api'
import ProductCard from '../components/ProductCard'
import ProductCardSkeleton from '../components/ProductCardSkeleton'
import PageHead from '../components/PageHead'
import Seo from '../components/Seo'
import { PAD, btnSolid, btnOutline, pgrid, emptyState } from '../components/ui/styles'

const categories = [
  { key: 'all', label: 'All products' },
  { key: 'mobile', label: 'Smartphones' },
  { key: 'perfume', label: 'Perfumes' },
  { key: 'headphone', label: 'Accessories' },
]
const PAGE_SIZE = 12

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'all'
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [reloadKey, setReloadKey] = useState(0)

  // Debounce typing so we don't hit the API on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => setSearch(input.trim()), 300)
    return () => clearTimeout(t)
  }, [input])

  useEffect(() => {
    let alive = true
    api.getProducts({ category, search, inStock: 'true' })
      .then((data) => { if (alive) { setProducts(data || []); setError(''); setVisible(PAGE_SIZE) } })
      .catch((err) => { if (alive) { console.error('Failed to load products:', err); setProducts([]); setError(err.message) } })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [category, search, reloadKey])

  const sorted = useMemo(() => [...products].sort((a, b) => {
    if (sort === 'price-asc') return a.listedPrice - b.listedPrice
    if (sort === 'price-desc') return b.listedPrice - a.listedPrice
    return new Date(b.createdAt) - new Date(a.createdAt)
  }), [products, sort])

  const pick = (key) => { setLoading(true); if (key === 'all') setParams({}); else setParams({ category: key }) }
  const hasFilters = category !== 'all' || input
  const clearAll = () => { setInput(''); setSearch(''); if (category !== 'all') { setLoading(true); setParams({}) } }

  return (
    <div className="min-h-screen bg-base" data-theme="light">
      <Seo title="Shop" description="Browse genuine smartphones, perfumes and accessories in stock now." />
      <PageHead eyebrow="The collection" title="Explore what’s in stock">
        Find the perfect device, fragrance or accessory from our hand-picked selection.
      </PageHead>

      <div className={`mx-auto max-w-[82rem] pb-24 pt-10 ${PAD}`}>
        <div className="mb-5 flex flex-col gap-4 min-[1000px]:flex-row min-[1000px]:items-center min-[1000px]:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button key={c.key} type="button" aria-pressed={category === c.key} onClick={() => pick(c.key)} className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition ${category === c.key ? 'border-dark bg-dark text-text-light' : 'border-border bg-surface text-text-secondary hover:border-text-primary hover:text-text-primary'}`}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative block sm:w-64">
              <span className="sr-only">Search products</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
              <input className="h-[2.9rem] w-full min-w-0 appearance-none rounded-[.9rem] border border-border bg-surface pl-10 pr-9 text-[.92rem] text-text-primary outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgba(201,74,6,.15)]" type="search" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search products…" />
              {input && <button type="button" className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-text-muted hover:bg-black/5 hover:text-text-primary" aria-label="Clear search" onClick={() => setInput('')}><X className="h-4 w-4" /></button>}
            </label>
            <label className="relative block sm:w-52">
              <span className="sr-only">Sort products</span>
              <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
              <select className="h-[2.9rem] w-full min-w-0 appearance-none rounded-[.9rem] border border-border bg-surface pl-10 pr-9 text-[.92rem] text-text-primary outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgba(201,74,6,.15)]" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest arrivals</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>

        {!loading && !error && (
          <div className="mb-5 mt-6 flex justify-between gap-4 text-sm text-text-muted" aria-live="polite">
            <span>{sorted.length} {sorted.length === 1 ? 'product' : 'products'}</span>
            {hasFilters && <button type="button" className="font-semibold text-brand underline underline-offset-4" onClick={clearAll}>Clear filters</button>}
          </div>
        )}

        {loading ? (
          <div className={pgrid} aria-busy="true">{Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}</div>
        ) : error ? (
          <div className={emptyState}>
            <h3>We couldn’t load the products</h3>
            <p>{error}</p>
            <button type="button" className={btnSolid} onClick={() => { setLoading(true); setReloadKey((k) => k + 1) }}>Try again</button>
          </div>
        ) : sorted.length === 0 ? (
          <div className={emptyState}>
            <h3>No products found</h3>
            <p>Try adjusting your search or category filters.</p>
            {hasFilters && <button type="button" className={btnSolid} onClick={clearAll}>Clear filters</button>}
          </div>
        ) : (
          <>
            <div className={pgrid}>
              {sorted.slice(0, visible).map((p, i) => <ProductCard key={p._id} product={p} priority={i < 4} />)}
            </div>
            {visible < sorted.length && (
              <div className="mt-10 flex justify-center">
                <button type="button" className={btnOutline} onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Show more ({sorted.length - visible} left)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
