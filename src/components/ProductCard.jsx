import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faShoppingBag, faEye, faStar, faCheck, faLock } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import ProductModal from './ProductModal'
import { triggerAuthToast } from './AuthToast'

const BADGE_AR = {
  Bestseller: 'الأكثر مبيعاً', New: 'جديد', Hot: 'رائج',
  Exclusive: 'حصري', Iconic: 'أيقوني', 'For Her': 'للمرأة',
  Sale: 'تخفيض', Deal: 'عرض',
}

export default function ProductCard({
  image, name, nameAr, brand, price, badge, originalPrice,
  rating = 4.8, index = 0, notes, description, descriptionAr
}) {
  const [added, setAdded]   = useState(false)
  const [modal, setModal]   = useState(false)
  const [shake, setShake]   = useState(false)   // auth-needed shake

  const { addToCart, toggleFavorite, isFavorite } = useCart()
  const { user, openLogin } = useAuth()
  const { lang }            = useLang()
  const isRtl = lang === 'ar'

  const liked      = isFavorite(name)
  const displayName = isRtl && nameAr ? nameAr : name
  const product    = { image, name, nameAr, brand, price, badge, originalPrice, rating, notes,
                       description: isRtl ? (descriptionAr || description) : description }

  const discount = originalPrice
    ? Math.round((1 - parseFloat(price.replace('$','')) / parseFloat(originalPrice.replace('$',''))) * 100)
    : null

  const badgeLabel = isRtl ? (BADGE_AR[badge] || badge) : badge

  /* ── auth-gated add to cart ── */
  const handleAdd = (e) => {
    e.stopPropagation()
    if (!user) {
      setShake(true); setTimeout(() => setShake(false), 600)
      openLogin()
      return
    }
    addToCart(product, 1, '100ml', user, openLogin)
    setAdded(true)
    setTimeout(() => setAdded(false), 1900)
  }

  /* ── auth-gated favorite ── */
  const handleFav = (e) => {
    e.stopPropagation()
    if (!user) { triggerAuthToast(); return }
    toggleFavorite(product, user, openLogin)
  }

  return (
    <>
      <motion.div
        className="product-card"
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setModal(true)}
        animate={shake ? { x: [-6, 6, -6, 6, 0] } : {}}
      >
        {/* Badges */}
        <div className={`absolute top-4 z-20 flex flex-col gap-1.5 ${isRtl ? 'right-3' : 'left-3'}`}>
          {badge && (
            <span className="font-ar font-bold px-3 py-1 text-white bg-orange"
              style={{ fontSize: '0.68rem' }}>
              {badgeLabel}
            </span>
          )}
          {discount && (
            <span className="font-ar font-bold px-2 py-0.5 bg-red-600 text-white"
              style={{ fontSize: '0.68rem' }}>
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist — shows lock if not logged in */}
        <motion.button
          onClick={handleFav}
          whileTap={{ scale: 0.8 }}
          title={!user ? (isRtl ? 'سجّل دخولك أولاً' : 'Sign in to save') : ''}
          className={`absolute top-4 z-20 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 ${isRtl ? 'left-3' : 'right-3'}`}
          style={{
            background: liked ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.06)',
            color: liked ? '#ef4444' : 'rgba(255,255,255,0.4)',
            border: liked ? '1px solid rgba(239,68,68,0.3)' : '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <FontAwesomeIcon
            icon={!user ? faLock : faHeart}
            style={{ fontSize: !user ? '0.65rem' : '0.78rem' }}
          />
        </motion.button>

        {/* Image */}
        <div className="product-card-img-wrap">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-40 h-40 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255,69,0,0.06) 0%, transparent 70%)' }} />
          </div>
          <img src={image} alt={displayName} className="product-card-bottle" />
          <div className="product-card-overlay">
            <button
              className="product-card-qv-btn font-ar"
              onClick={e => { e.stopPropagation(); setModal(true) }}
            >
              <FontAwesomeIcon icon={faEye} />
              {isRtl ? 'عرض سريع' : 'Quick View'}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="product-card-info">
          <div className="flex items-center justify-between">
            <span className="font-ar font-bold text-orange uppercase tracking-widest"
              style={{ fontSize: '0.65rem' }}>
              {brand}
            </span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar}
                  className={i < Math.round(rating) ? 'text-orange' : 'text-white/10'}
                  style={{ fontSize: '0.5rem' }}
                />
              ))}
              <span className="font-ar text-white/40 ms-1" style={{ fontSize: '0.68rem' }}>{rating}</span>
            </div>
          </div>

          <h3 className="font-ar font-semibold text-white leading-snug"
            style={{ fontSize: isRtl ? '1rem' : '1.05rem' }}>
            {displayName}
          </h3>

          <div className="flex items-center justify-between gap-2 mt-auto">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-white" style={{ fontSize: '1.25rem' }}>{price}</span>
              {originalPrice && (
                <span className="font-ar line-through text-white/25" style={{ fontSize: '0.8rem' }}>{originalPrice}</span>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.button
                key={added ? 'a' : 'n'}
                className={`product-card-add font-ar ${added ? 'added' : ''}`}
                onClick={handleAdd}
                whileTap={{ scale: 0.92 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.18 }}
                title={!user ? (isRtl ? 'سجّل دخولك أولاً' : 'Sign in to add') : ''}
              >
                <FontAwesomeIcon
                  icon={added ? faCheck : (!user ? faLock : faShoppingBag)}
                  style={{ fontSize: '0.75rem' }}
                />
                <span style={{ fontSize: '0.78rem' }}>
                  {added
                    ? (isRtl ? '✓ تمت' : '✓ Added!')
                    : !user
                      ? (isRtl ? 'دخول' : 'Sign in')
                      : (isRtl ? 'أضف' : 'Add')}
                </span>
              </motion.button>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {modal && <ProductModal product={product} onClose={() => setModal(false)} />}
    </>
  )
}
