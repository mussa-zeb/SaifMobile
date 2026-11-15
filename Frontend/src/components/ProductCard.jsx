import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ImageOff, Heart, ShoppingCart, Star } from 'lucide-react'
import { CURRENCY } from '../config'
import { isFavorite, toggleFavorite } from '../utils/favorites'

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false)
  const [fav, setFav] = useState(false)
  const displayImage = product.images?.[0] || product.image;

  useEffect(() => {
    setFav(isFavorite(product._id))
  }, [product._id])

  const handleFav = (e) => {
    e.preventDefault()
    setFav(toggleFavorite(product._id))
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3 }}>
      <Link to={`/item/${product._id}`} className="group flex flex-col h-full bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 hover:border-gray-200 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all relative">
        
        {/* Heart Icon */}
        <button 
          onClick={handleFav}
          className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur rounded-full shadow-sm hover:scale-110 transition-transform"
        >
          <Heart className={`h-4 w-4 ${fav ? 'fill-brand text-brand' : 'text-gray-400'}`} />
        </button>

        {/* Image Area */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center mb-4">
          {displayImage && !imgError ? (
            <img 
              src={displayImage} 
              alt={product.name} 
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110" 
              onError={() => setImgError(true)}
            />
          ) : (
            <ImageOff className="h-10 w-10 text-gray-300" />
          )}
          {product.stock < 1 && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
              <span className="bg-dark text-white text-xs font-bold px-3 py-1 rounded-full">Sold Out</span>
            </div>
          )}
        </div>
        
        {/* Content Area */}
        <div className="flex flex-col flex-1">
          <div className="flex items-center gap-1 mb-1">
            {/* Fake Stars for UI matching */}
            {[1,2,3,4,5].map(s => <Star key={s} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}
            <span className="text-[10px] text-gray-400 ml-1">(4.8)</span>
          </div>
          
          <h3 className="font-bold text-text-primary text-sm sm:text-base line-clamp-1 leading-tight mb-1">{product.name}</h3>
          <p className="text-xs text-gray-500 mb-3">{product.color || 'Standard'}</p>
          
          <div className="mt-auto flex items-end justify-between">
            <div>
              <span className="text-lg font-extrabold text-brand">
                {CURRENCY} {Number(product.listedPrice).toLocaleString()}
              </span>
            </div>
            
            <button className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand hover:text-white transition-colors">
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}