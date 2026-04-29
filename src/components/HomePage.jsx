import React, { useState, useEffect } from 'react'
import ProductCard from './ProductCard'

const HomePage = ({ products, favorites, onToggleFavorite, onProductClick }) => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="grid">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="product-card" style={{ height: '220px', background: '#f0f0f0', animation: 'pulse 1.5s infinite ease-in-out' }}>
            <div style={{ height: '140px' }}></div>
            <div style={{ height: '16px', background: '#e0e0e0', borderRadius: '4px', width: '80%' }}></div>
            <div style={{ height: '20px', background: '#e0e0e0', borderRadius: '4px', width: '40%', marginTop: '8px' }}></div>
          </div>
        ))}
        <style>{`
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 1; }
            100% { opacity: 0.6; }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard 
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
          onClick={() => onProductClick(product)}
        />
      ))}
    </div>
  )
}

export default HomePage

