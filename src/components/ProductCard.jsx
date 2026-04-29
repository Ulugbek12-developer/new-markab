import React from 'react'
import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const ProductCard = ({ product, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <motion.div 
      className="product-card"
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      onClick={onClick}
    >
      <button 
        style={{ 
          position: 'absolute', 
          top: '12px', 
          right: '12px', 
          zIndex: 10,
          background: isFavorite ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.8)',
          borderRadius: '50%',
          padding: '6px',
          boxShadow: 'var(--shadow-sm)'
        }}
        onClick={(e) => {
          e.stopPropagation()
          onToggleFavorite(product.id)
        }}
      >
        <Heart 
          size={18} 
          fill={isFavorite ? "#ff3b30" : "transparent"} 
          color={isFavorite ? "#ff3b30" : "var(--muted)"} 
        />
      </button>

      <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img 
          src={product.images[0]} 
          alt={product.name} 
          style={{ maxHeight: '100%', objectFit: 'contain' }}
          loading="lazy"
        />
      </div>

      <div style={{ marginTop: 'auto' }}>
        <h3 className="model-name">{product.name}</h3>
        <p className="price">{product.price}</p>
      </div>
    </motion.div>
  )
}

export default ProductCard
