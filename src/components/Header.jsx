import React from 'react'
import { ChevronLeft, Heart } from 'lucide-react'

const Header = ({ currentPage, onBack, onOpenFavorites }) => {
  return (
    <header className="glass sticky top-0 z-50" style={{ 
      height: 'var(--header-height)', 
      paddingTop: 'var(--safe-area-inset-top)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingLeft: '16px',
      paddingRight: '16px',
      borderBottom: '1px solid rgba(0,0,0,0.05)',
      position: 'sticky',
      top: 0
    }}>
      <div style={{ width: '40px' }}>
        {(currentPage === 'details' || currentPage === 'favorites') && (
          <button onClick={onBack} style={{ display: 'flex', alignItems: 'center' }}>
            <ChevronLeft size={28} color="var(--foreground)" />
          </button>
        )}
      </div>

      <h1 style={{ 
        fontSize: '1.2rem', 
        fontWeight: '700', 
        letterSpacing: '-0.5px' 
      }}>
        MARKAB
      </h1>

      <div style={{ width: '40px', display: 'flex', justifyContent: 'flex-end' }}>
        {currentPage === 'home' && (
          <button onClick={onOpenFavorites}>
            <Heart size={24} color="var(--foreground)" />
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
