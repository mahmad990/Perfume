import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart,      setCart]      = useState([])
  const [cartOpen,  setCartOpen]  = useState(false)
  const [favorites, setFavorites] = useState([])
  const [favOpen,   setFavOpen]   = useState(false)

  // ── Add to cart — requires auth ──────────────────────────────
  const addToCart = (product, qty = 1, size = '100ml', user, openLogin) => {
    if (!user) {
      openLogin?.()
      return false
    }
    setCart(prev => {
      const key = `${product.name}-${size}`
      const ex  = prev.find(i => i.key === key)
      if (ex) return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { ...product, qty, size, key }]
    })
    setCartOpen(true)
    return true
  }

  // ── Toggle favorite — requires auth ─────────────────────────
  const toggleFavorite = (product, user, openLogin) => {
    if (!user) {
      openLogin?.()
      return false
    }
    setFavorites(prev => {
      const exists = prev.find(p => p.name === product.name)
      if (exists) return prev.filter(p => p.name !== product.name)
      return [...prev, product]
    })
    return true
  }

  const isFavorite    = name => favorites.some(p => p.name === name)
  const removeFromCart = key  => setCart(prev => prev.filter(i => i.key !== key))
  const updateQty     = (key, qty) => {
    if (qty < 1) return removeFromCart(key)
    setCart(prev => prev.map(i => i.key === key ? { ...i, qty } : i))
  }

  const total = cart.reduce((s, i) => s + parseFloat(i.price.replace('$', '')) * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty, total, count,
      cartOpen, setCartOpen,
      favorites, toggleFavorite, isFavorite,
      favOpen, setFavOpen,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
