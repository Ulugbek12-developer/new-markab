import React, { useState } from 'react'
import { Heart, CreditCard, Box, Battery, Cpu, Smartphone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const ProductDetails = ({ product, isFavorite, onToggleFavorite, onBack }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0)

  const handleBuy = () => {
    // Telegram WebApp integration
    const tg = window.Telegram?.WebApp
    if (tg) {
      tg.MainButton.setText(`Buy ${product.name} for ${product.price}`)
      tg.MainButton.show()
      tg.MainButton.onClick(() => {
        tg.sendData(JSON.stringify({
          action: 'buy',
          productId: product.id,
          productName: product.name,
          price: product.price
        }))
        tg.MainButton.hide()
      })
    } else {
      alert(`Buying ${product.name}... (Telegram WebApp not detected)`)
    }
  }

  return (
    <div style={{ paddingBottom: '100px' }}>
      <div style={{ position: 'relative', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--secondary)', margin: '0 -16px', borderRadius: '0 0 24px 24px' }}>
        <img 
          src={product.images[currentImgIndex]} 
          alt={product.name} 
          style={{ maxHeight: '80%', objectFit: 'contain' }} 
        />
        
        <button 
          style={{ 
            position: 'absolute', 
            top: '20px', 
            right: '20px', 
            background: 'white', 
            borderRadius: '50%', 
            padding: '10px', 
            boxShadow: 'var(--shadow-md)' 
          }}
          onClick={() => onToggleFavorite(product.id)}
        >
          <Heart 
            size={24} 
            fill={isFavorite ? "#ff3b30" : "transparent"} 
            color={isFavorite ? "#ff3b30" : "var(--muted)"} 
          />
        </button>

        <div style={{ position: 'absolute', bottom: '20px', display: 'flex', gap: '8px' }}>
          {product.images.map((_, i) => (
            <div 
              key={i} 
              style={{ 
                width: '6px', 
                height: '6px', 
                borderRadius: '50%', 
                background: currentImgIndex === i ? 'var(--accent)' : 'var(--border)' 
              }} 
            />
          ))}
        </div>
      </div>

      <div style={{ marginTop: '24px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{product.name}</h2>
        <p className="price" style={{ fontSize: '1.4rem', marginTop: '4px' }}>{product.price}</p>
      </div>

      <div style={{ marginTop: '32px' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '16px' }}>Specifications</h4>
        
        <div className="spec-item">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Box size={18} color="var(--muted)" />
            <span className="spec-label">Storage</span>
          </div>
          <span className="spec-value">{product.specs.storage}</span>
        </div>

        <div className="spec-item">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Battery size={18} color="var(--muted)" />
            <span className="spec-label">Battery Health</span>
          </div>
          <span className="spec-value">{product.specs.battery}</span>
        </div>

        <div className="spec-item">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Smartphone size={18} color="var(--muted)" />
            <span className="spec-label">Condition</span>
          </div>
          <span className="spec-value">{product.specs.condition}</span>
        </div>

        <div className="spec-item">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} color="var(--muted)" />
            <span className="spec-label">Chip</span>
          </div>
          <span className="spec-value">{product.specs.chip}</span>
        </div>
      </div>

      <div style={{ 
        position: 'fixed', 
        bottom: '0', 
        left: '0', 
        right: '0', 
        padding: '16px', 
        background: 'rgba(255,255,255,0.8)', 
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid var(--border)',
        zIndex: 51
      }}>
        <button className="buy-button" onClick={handleBuy}>
          Buy Now
        </button>
      </div>
    </div>
  )
}

export default ProductDetails
