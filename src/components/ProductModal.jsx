import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes, faShoppingBag, faHeart, faStar, faCheck, faTruck, faShield, faRotateLeft, faLock } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { triggerAuthToast } from './AuthToast'
import { useLang } from '../context/LangContext'

export default function ProductModal({ product, onClose }) {
  const [qty, setQty]   = useState(1)
  const [added, setAdded] = useState(false)
  const [size, setSize] = useState('100ml')

  const { addToCart, toggleFavorite, isFavorite } = useCart()
  const { user, openLogin } = useAuth()
  const { lang } = useLang()
  const isRtl = lang === 'ar'

  if (!product) return null

  const {
    image, name, nameAr, brand, price, originalPrice, rating = 4.8, badge,
    notes = { top: ['Bergamot', 'Pepper'], heart: ['Lavender', 'Iris'], base: ['Amber', 'Musk'] },
    description = "A masterpiece of modern perfumery. Crafted from the world's finest ingredients.",
  } = product

  const displayName = isRtl && nameAr ? nameAr : name
  const liked = isFavorite(name)
  const discount = originalPrice
    ? Math.round((1 - parseFloat(price.replace('$','')) / parseFloat(originalPrice.replace('$',''))) * 100)
    : null

  const noteLabels = isRtl
    ? { top: 'القمة', heart: 'القلب', base: 'القاعدة' }
    : { top: 'Top', heart: 'Heart', base: 'Base' }

  const handleAdd = () => {
    if (!user) { triggerAuthToast(); onClose(); return }
    addToCart(product, qty, size, user, openLogin)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleFav = () => {
    if (!user) { triggerAuthToast(); onClose(); return }
    toggleFavorite(product, user, openLogin)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }} />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 24 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-3xl overflow-y-auto"
          style={{ background: '#060d14', border: '1px solid rgba(255,69,0,0.25)', maxHeight: '90vh', boxShadow: '0 40px 80px rgba(0,0,0,0.9)' }}
          onClick={e => e.stopPropagation()}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-orange" />

          {/* Close */}
          <button onClick={onClose}
            className="absolute top-4 z-10 w-9 h-9 flex items-center justify-center transition-all text-white/30 hover:text-orange"
            style={{ [isRtl ? 'left' : 'right']: 16 }}
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>

          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative flex items-center justify-center p-10 min-h-[300px]"
              style={{ background: 'linear-gradient(160deg, #0e1f2f 0%, #060d14 100%)' }}
            >
              <div className="absolute w-52 h-52 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(255,69,0,0.08) 0%, transparent 70%)' }} />
              {badge && (
                <div className={`absolute top-4 z-10 ${isRtl ? 'right-4' : 'left-4'}`}>
                  <span className="font-ar font-bold text-white bg-orange px-3 py-1" style={{ fontSize: '0.7rem' }}>{badge}</span>
                </div>
              )}
              {discount && (
                <div className={`absolute top-4 z-10 ${isRtl ? 'left-4' : 'right-4'}`}>
                  <span className="font-ar font-bold bg-red-600 text-white px-2 py-0.5" style={{ fontSize: '0.7rem' }}>-{discount}%</span>
                </div>
              )}
              <motion.img src={image} alt={displayName} className="relative z-10 object-contain"
                style={{ height: 260, maxWidth: 200, filter: 'drop-shadow(0 12px 30px rgba(0,0,0,0.8))' }}
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Details */}
            <div className="p-7 flex flex-col gap-4">
              <div>
                <p className="font-ar font-bold text-orange uppercase tracking-widest mb-1" style={{ fontSize: '0.68rem' }}>{brand}</p>
                <h2 className="font-ar font-bold text-white leading-tight" style={{ fontSize: isRtl ? '1.7rem' : '1.8rem', lineHeight: 1.15 }}>{displayName}</h2>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar}
                      className={i < Math.floor(rating) ? 'text-orange' : 'text-white/10'}
                      style={{ fontSize: '0.72rem' }}
                    />
                  ))}
                </div>
                <span className="font-ar text-white/40 text-xs">{rating}/5</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-white" style={{ fontSize: '2rem' }}>{price}</span>
                {originalPrice && <span className="font-ar line-through text-white/30 text-base">{originalPrice}</span>}
                {discount && <span className="font-ar font-semibold text-green-400 bg-green-400/10 px-2 py-0.5 text-xs">{isRtl ? `وفّر ${discount}%` : `Save ${discount}%`}</span>}
              </div>

              <p className="font-ar text-white/50 leading-relaxed" style={{ fontSize: '0.88rem' }}>{description}</p>

              {/* Notes */}
              <div className="p-4" style={{ background: 'rgba(255,69,0,0.04)', border: '1px solid rgba(255,69,0,0.12)' }}>
                <p className="font-ar font-bold text-orange uppercase tracking-widest mb-3" style={{ fontSize: '0.65rem' }}>
                  {isRtl ? 'مكونات العطر' : 'Fragrance Notes'}
                </p>
                {['top', 'heart', 'base'].map(k => (
                  <div key={k} className="flex items-start gap-3 mb-2">
                    <span className="font-ar text-white/30 w-12 shrink-0" style={{ fontSize: '0.7rem' }}>{noteLabels[k]}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(notes[k] || []).map(n => (
                        <span key={n} className="font-ar text-white/60 border border-white/10 px-2 py-0.5"
                          style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.03)' }}>{n}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Size */}
              <div>
                <p className="font-ar text-white/40 uppercase tracking-widest mb-2" style={{ fontSize: '0.65rem' }}>
                  {isRtl ? 'الحجم' : 'Size'}
                </p>
                <div className="flex gap-2">
                  {['30ml','50ml','100ml','200ml'].map(s => (
                    <button key={s} onClick={() => setSize(s)}
                      className="font-ar font-semibold px-3 py-1.5 border transition-all text-sm"
                      style={{
                        background: size===s ? '#ff4500' : 'transparent',
                        color: size===s ? '#fff' : 'rgba(255,255,255,0.4)',
                        borderColor: size===s ? '#ff4500' : 'rgba(255,255,255,0.1)',
                      }}>{s}</button>
                  ))}
                </div>
              </div>

              {/* Qty + Add + Fav */}
              <div className="flex items-center gap-3">
                {/* Qty */}
                <div className="flex items-center border border-white/10">
                  <button onClick={() => setQty(q => Math.max(1, q-1))}
                    className="w-9 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors text-lg">−</button>
                  <span className="w-10 text-center font-ar font-bold text-white text-sm">{qty}</span>
                  <button onClick={() => setQty(q => q+1)}
                    className="w-9 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors text-lg">+</button>
                </div>

                {/* Add */}
                <motion.button whileTap={{ scale: 0.97 }} onClick={handleAdd}
                  className="flex-1 flex items-center justify-center gap-2 py-3 font-ar font-bold text-sm transition-all duration-300"
                  style={{ background: added ? '#16a34a' : '#ff4500', color: '#fff' }}
                >
                  <FontAwesomeIcon icon={added ? faCheck : (!user ? faLock : faShoppingBag)} />
                  {added
                    ? (isRtl ? '✓ تمت الإضافة!' : '✓ Added!')
                    : !user
                      ? (isRtl ? 'سجّل دخولك أولاً' : 'Sign in to add')
                      : (isRtl ? 'أضف للحقيبة' : 'Add to Bag')}
                </motion.button>

                {/* Fav */}
                <button onClick={handleFav}
                  className="w-12 h-12 flex items-center justify-center border transition-all"
                  style={{
                    border: liked ? '1px solid rgba(239,68,68,0.4)' : '1px solid rgba(255,255,255,0.1)',
                    color: liked ? '#ef4444' : !user ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.4)',
                    background: liked ? 'rgba(239,68,68,0.08)' : 'transparent',
                  }}
                  title={!user ? (isRtl ? 'سجّل دخولك أولاً' : 'Sign in first') : ''}
                >
                  <FontAwesomeIcon icon={!user ? faLock : faHeart} />
                </button>
              </div>

              {/* Auth notice if not logged in */}
              {!user && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 px-4 py-3"
                  style={{ background: 'rgba(255,69,0,0.06)', border: '1px solid rgba(255,69,0,0.2)' }}
                >
                  <FontAwesomeIcon icon={faLock} className="text-orange" style={{ fontSize: '0.8rem' }} />
                  <p className="font-ar text-white/50 text-xs">
                    {isRtl
                      ? 'سجّل دخولك أو أنشئ حساباً للإضافة للحقيبة والمفضلة'
                      : 'Sign in or create an account to add items to your bag and favorites'}
                  </p>
                  <button onClick={() => { openLogin(); onClose() }}
                    className="font-ar font-bold text-orange text-xs underline underline-offset-2 shrink-0 hover:text-orange-h transition-colors">
                    {isRtl ? 'دخول' : 'Sign in'}
                  </button>
                </motion.div>
              )}

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {[[faTruck, isRtl ? 'شحن مجاني' : 'Free Shipping'],
                  [faShield, isRtl ? '١٠٠٪ أصيل' : '100% Authentic'],
                  [faRotateLeft, isRtl ? 'إرجاع سهل' : 'Easy Returns']
                ].map(([icon, label]) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={icon} className="text-orange" style={{ fontSize: '0.75rem' }} />
                    <span className="font-ar text-white/40" style={{ fontSize: '0.78rem' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
