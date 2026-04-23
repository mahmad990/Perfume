import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes, faTrash, faShoppingBag, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'

export default function CartDrawer() {
  const { cart, removeFromCart, updateQty, total, count, cartOpen, setCartOpen } = useCart()
  const { user, openLogin } = useAuth()
  const { lang } = useLang()
  const isRtl = lang === 'ar'

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[90]"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          />
          <motion.div
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className={`fixed top-0 bottom-0 w-full max-w-md z-[91] flex flex-col ${isRtl ? 'left-0' : 'right-0'}`}
            style={{ background: '#001621', borderLeft: isRtl ? 'none' : '1px solid rgba(255,65,3,0.2)', borderRight: isRtl ? '1px solid rgba(255,65,3,0.2)' : 'none' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faShoppingBag} style={{ color: '#ff4103' }} />
                <h2 className="font-ar font-bold text-white text-lg">{isRtl ? 'حقيبتك' : 'Your Bag'}</h2>
                {count > 0 && (
                  <span className="font-ar font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center bg-orange text-white">{count}</span>
                )}
              </div>
              <button onClick={() => setCartOpen(false)}
                className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-orange transition-colors">
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,65,3,0.06)', border: '1px solid rgba(255,65,3,0.12)' }}>
                    <FontAwesomeIcon icon={faShoppingBag} style={{ fontSize: '2rem', color: 'rgba(255,65,3,0.25)' }} />
                  </div>
                  <p className="font-ar font-semibold text-white text-xl">{isRtl ? 'الحقيبة فارغة' : 'Your bag is empty'}</p>
                  <p className="font-ar text-sm text-white/35">{isRtl ? 'ابدأ التسوق لإضافة منتجات' : 'Start shopping to add items'}</p>
                  <button onClick={() => setCartOpen(false)} className="btn-orange font-ar mt-2" style={{ padding: '12px 28px', fontSize: '0.85rem' }}>
                    {isRtl ? 'تسوق الآن' : 'Shop Now'}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map(item => (
                    <motion.div key={item.key} layout initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                      className="flex gap-4 p-4" style={{ background: '#002030', border: '1px solid rgba(255,255,255,0.05)' }}
                    >
                      <div className="w-20 h-20 flex items-center justify-center shrink-0" style={{ background: '#001621' }}>
                        <img src={item.image} alt={item.name} className="h-16 w-auto object-contain"
                          style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.6))' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-ar font-bold uppercase tracking-widest text-orange" style={{ fontSize: '0.62rem' }}>{item.brand}</p>
                        <p className="font-ar font-semibold text-white truncate" style={{ fontSize: '0.92rem' }}>{item.name}</p>
                        <p className="font-ar text-white/30 text-xs">{item.size}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-white/10">
                            <button onClick={() => updateQty(item.key, item.qty - 1)}
                              className="w-7 h-7 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-colors text-sm">−</button>
                            <span className="w-7 text-center font-ar font-bold text-white text-sm">{item.qty}</span>
                            <button onClick={() => updateQty(item.key, item.qty + 1)}
                              className="w-7 h-7 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-colors text-sm">+</button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-ar font-bold text-white text-sm">
                              ${(parseFloat(item.price.replace('$','')) * item.qty).toFixed(0)}
                            </span>
                            <button onClick={() => removeFromCart(item.key)} className="text-white/30 hover:text-red-400 transition-colors">
                              <FontAwesomeIcon icon={faTrash} style={{ fontSize: '0.8rem' }} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 space-y-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex items-center justify-between">
                  <span className="font-ar text-white/40 text-sm">{isRtl ? `الإجمالي (${count} عنصر)` : `Subtotal (${count} items)`}</span>
                  <span className="font-display font-bold text-white text-2xl">${total.toFixed(0)}</span>
                </div>
                <p className="font-ar text-white/25 text-xs">{isRtl ? '✓ شحن مجاني على هذا الطلب' : '✓ Free shipping on this order'}</p>
                <button className="btn-orange font-ar w-full flex items-center justify-center gap-2">
                  {isRtl ? 'إتمام الشراء' : 'Checkout'}
                  <FontAwesomeIcon icon={faArrowRight} className={isRtl ? 'rotate-180' : ''} style={{ fontSize: '0.8rem' }} />
                </button>
                <button onClick={() => setCartOpen(false)} className="w-full font-ar text-white/30 hover:text-white/60 transition-colors py-2 text-xs uppercase tracking-widest">
                  {isRtl ? 'متابعة التسوق' : 'Continue Shopping'}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
