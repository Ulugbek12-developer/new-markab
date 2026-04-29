import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import HomePage from './components/HomePage'
import ProductDetails from './components/ProductDetails'
import FavoritesPage from './components/FavoritesPage'
import productsData from './data/products.json'

const App = () => {
  const [products, setProducts] = useState(productsData)
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [favorites, setFavorites] = useState([])

  // Load favorites from local storage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('markab_favorites')
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Save favorites to local storage
  useEffect(() => {
    localStorage.setItem('markab_favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId)
      } else {
        return [...prev, productId]
      }
    })
  }

  const navigateTo = (page, product = null) => {
    setCurrentPage(page)
    if (product) setSelectedProduct(product)
  }

  const handleBack = () => {
    if (currentPage === 'details') {
      setCurrentPage('home')
    } else if (currentPage === 'favorites') {
      setCurrentPage('home')
    }
  }

  return (
    <div className="app-container">
      <Header 
        currentPage={currentPage} 
        onBack={handleBack} 
        onOpenFavorites={() => navigateTo('favorites')} 
      />
      
      <main className="container">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <HomePage 
                products={products} 
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onProductClick={(p) => navigateTo('details', p)}
              />
            </motion.div>
          )}

          {currentPage === 'details' && selectedProduct && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, type: 'spring', damping: 25, stiffness: 200 }}
              className="page-transition"
            >
              <ProductDetails 
                product={selectedProduct} 
                isFavorite={favorites.includes(selectedProduct.id)}
                onToggleFavorite={toggleFavorite}
                onBack={handleBack}
              />
            </motion.div>
          )}

          {currentPage === 'favorites' && (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <FavoritesPage 
                products={products.filter(p => favorites.includes(p.id))}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onProductClick={(p) => navigateTo('details', p)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
