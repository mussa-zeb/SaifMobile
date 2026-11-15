import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { api } from '../api'
import ProductCard from '../components/ProductCard'

const categories = [
  { key: 'all', label: 'All Products' },
  { key: 'mobile', label: 'Smartphones' },
  { key: 'perfume', label: 'Perfumes' },
  { key: 'headphone', label: 'Accessories' },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'all'
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.getProducts({ category, search, inStock: 'true' })
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [category, search])

  const sorted = [...products].sort((a, b) => {
    if (sort === 'price-asc') return a.listedPrice - b.listedPrice
    if (sort === 'price-desc') return b.listedPrice - a.listedPrice
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  return (
    <div className="bg-base min-h-screen">
      {/* Shop Header */}
      <div className="bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h1 className="page-title">Explore Our Collection</h1>
          <p className="page-subtitle">Find the perfect gear and fragrances from our premium selection.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Filters & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => c.key === 'all' ? setParams({}) : setParams({ category: c.key })}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  category === c.key 
                    ? 'bg-brand text-white shadow-md shadow-brand/20' 
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-brand hover:text-brand'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pl-10 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>
            <div className="relative w-full sm:w-48">
              <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <select 
                value={sort} 
                onChange={(e) => setSort(e.target.value)} 
                className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pl-10 text-sm font-semibold text-gray-900 outline-none transition focus:border-brand cursor-pointer"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {!loading && sorted.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-gray-300 p-20 text-center bg-white">
            <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your search or category filters.</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {sorted.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </div>
    </div>
  )
}