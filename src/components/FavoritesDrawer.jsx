import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes, faHeart, faShoppingBag, faTrash } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'

export default function FavoritesDrawer() {
  const { favorites, toggleFavorite, addToCart, favOpen, setFavOpen } = useCart()
  const { user, openLogin } = useAuth()
  const { lang } = useLang()
  const isRtl = lang === 'ar'

  return (
    <AnimatePresence>
      {favOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setFavOpen(false)}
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
                <FontAwesomeIcon icon={faHeart} style={{ color: '#ff4103' }} />
                <h2 className="font-ar font-bold text-white text-lg">
                  {isRtl ? 'المفضلة' : 'Favorites'}
                </h2>
                {favorites.length > 0 && (
                  <span className="font-ar font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#ff4103', color: '#fff' }}>
                    {favorites.length}
                  </span>
                )}
              </div>
              <button onClick={() => setFavOpen(false)} className="w-9 h-9 flex items-center justify-center transition-colors" style={{ color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={e => e.currentTarget.style.color = '#ff4103'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {favorites.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,65,3,0.08)', border: '1px solid rgba(255,65,3,0.15)' }}>
                    <FontAwesomeIcon icon={faHeart} style={{ fontSize: '2rem', color: 'rgba(255,65,3,0.3)' }} />
                  </div>
                  <p className="font-ar font-semibold text-white text-xl">{isRtl ? 'لا توجد مفضلة بعد' : 'No favorites yet'}</p>
                  <p className="font-ar text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>{isRtl ? 'اضغط على قلب المنتج لإضافته' : 'Tap the heart icon on any product'}</p>
                  <button onClick={() => setFavOpen(false)} className="btn-orange font-ar mt-2" style={{ fontSize: '0.85rem', padding: '12px 28px' }}>
                    {isRtl ? 'تصفح المجموعة' : 'Browse Collection'}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {favorites.map(item => (
                    <motion.div key={item.name} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4 p-4" style={{ background: '#002030', border: '1px solid rgba(255,255,255,0.05)' }}
                    >
                      <div className="w-20 h-20 flex items-center justify-center shrink-0" style={{ background: '#001621' }}>
                        <img src={item.image} alt={item.name} className="h-16 w-auto object-contain"
                          style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))' }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-ar font-semibold" style={{ fontSize: '0.7rem', color: '#ff4103', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{item.brand}</p>
                        <p className="font-ar font-semibold text-white truncate" style={{ fontSize: '0.95rem' }}>{item.name}</p>
                        <p className="font-ar font-bold" style={{ fontSize: '1.1rem', color: '#fff', marginTop: 4 }}>{item.price}</p>
                        <div className="flex gap-2 mt-3">
                          <button onClick={() => { addToCart(item, 1, '100ml', user, openLogin); setFavOpen(false) }}
                            className="flex items-center gap-1.5 font-ar font-semibold px-3 py-1.5 transition-all"
                            style={{ fontSize: '0.72rem', background: '#ff4103', color: '#fff' }}
                            onMouseEnter={e => e.currentTarget.style.background = '#cc3300'}
                            onMouseLeave={e => e.currentTarget.style.background = '#ff4103'}
                          >
                            <FontAwesomeIcon icon={faShoppingBag} style={{ fontSize: '0.7rem' }} />
                            {isRtl ? 'أضف للحقيبة' : 'Add to Bag'}
                          </button>
                          <button onClick={() => toggleFavorite(item)} className="w-8 h-8 flex items-center justify-center transition-colors"
                            style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                          >
                            <FontAwesomeIcon icon={faTrash} style={{ fontSize: '0.75rem' }} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
