import React from 'react'
import ProductCard from './ProductCard'
import { HeartOff } from 'lucide-react'

const FavoritesPage = ({ products, favorites, onToggleFavorite, onProductClick }) => {
  if (products.length === 0) {
    return (
      <div style={{ 
        height: '70vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '20px',
        textAlign: 'center'
      }}>
        <HeartOff size={64} color="var(--border)" strokeWidth={1} />
        <h3 style={{ marginTop: '20px', fontWeight: '600' }}>No favorites yet</h3>
        <p style={{ color: 'var(--muted)', marginTop: '8px' }}>Products you like will appear here for quick access.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: '20px 0' }}>Favorites</h2>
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
    </div>
  )
}

export default FavoritesPage
