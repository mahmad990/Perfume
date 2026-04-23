import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShoppingBag, faStar, faArrowRight, faArrowLeft, faTag, faCheck, faClock } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { triggerAuthToast } from './AuthToast'
import { useLang } from '../context/LangContext'

import creedImg          from '../assets/images/creed_aventus.jfif'
import tomFordImg        from '../assets/images/download__1_.jfif'
import mfkImg            from '../assets/images/baccarat.jfif'
import armaniSiImg       from '../assets/images/armani_si.jfif'
import cr7CrownImg       from '../assets/images/cr7_crown.jfif'
import ghazalImg         from '../assets/images/ghazal_world.jfif'
import diorFahrenheitImg from '../assets/images/dior_fahrenheit.jfif'
import givenchyImg       from '../assets/images/givenchy_gentleman.jfif'
import versaceFlameImg   from '../assets/images/versace_flame2.jfif'
import coucouImg         from '../assets/images/coucou_toi.jfif'

const deals = [
  { image: creedImg,          name: 'Aventus',            nameAr: 'أفينتوس',           brand: 'Creed',              original: 385, deal: 299, rating: 4.9, reviews: 2341 },
  { image: tomFordImg,        name: 'Ombré Leather',       nameAr: 'أومبري ليذر',        brand: 'Tom Ford',           original: 295, deal: 219, rating: 4.8, reviews: 1876 },
  { image: mfkImg,            name: 'Baccarat Rouge 540',  nameAr: 'باكارا روج ٥٤٠',     brand: 'MFK Paris',          original: 430, deal: 339, rating: 5.0, reviews: 3204 },
  { image: armaniSiImg,       name: 'Sì Intense',          nameAr: 'سي إنتنس',           brand: 'Giorgio Armani',     original: 175, deal: 129, rating: 4.9, reviews: 1543 },
  { image: cr7CrownImg,       name: 'CR7 Crown Edition',   nameAr: 'كريستيانو كراون',     brand: 'CR7',                original: 125, deal: 85,  rating: 4.7, reviews: 876  },
  { image: ghazalImg,         name: 'Ghazal World',        nameAr: 'غزال وورلد',         brand: 'Ghazal',             original: 165, deal: 119, rating: 4.8, reviews: 654  },
  { image: diorFahrenheitImg, name: 'Fahrenheit',          nameAr: 'فارنهايت',           brand: 'Dior',               original: 145, deal: 99,  rating: 4.8, reviews: 1230 },
  { image: givenchyImg,       name: 'Gentleman Reserve',   nameAr: 'جنتلمان ريزيرف',     brand: 'Givenchy',           original: 185, deal: 139, rating: 4.8, reviews: 987  },
  { image: versaceFlameImg,   name: 'Eros Flame',          nameAr: 'إيروس فليم',         brand: 'Versace',            original: 125, deal: 89,  rating: 4.7, reviews: 765  },
  { image: coucouImg,         name: 'CouCou Toi',          nameAr: 'كوكو توا',           brand: 'Arona',              original: 195, deal: 145, rating: 4.9, reviews: 432  },
]

function useCountdown() {
  const [time, setTime] = useState({ h: 14, m: 27, s: 43 })
  useEffect(() => {
    const id = setInterval(() => {
      setTime(p => {
        let { h, m, s } = p
        if (s > 0) return { h, m, s: s - 1 }
        if (m > 0) return { h, m: m - 1, s: 59 }
        if (h > 0) return { h: h - 1, m: 59, s: 59 }
        return { h: 23, m: 59, s: 59 }
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

const pad = n => String(n).padStart(2, '0')

function DealCard({ deal, index, isRtl }) {
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()
  const { user, openLogin } = useAuth()
  const discount = Math.round((1 - deal.deal / deal.original) * 100)
  const save = deal.original - deal.deal

  const handleAdd = (e) => {
    e.stopPropagation()
    if (!user) { triggerAuthToast(); return }
    addToCart({ image: deal.image, name: deal.name, nameAr: deal.nameAr, brand: deal.brand, price: `$${deal.deal}`, originalPrice: `$${deal.original}`, rating: deal.rating }, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden cursor-pointer"
      style={{
        background: 'linear-gradient(160deg, #0e1f2f 0%, #081422 100%)',
        border: '1px solid rgba(255,69,0,0.12)',
        transition: 'transform 0.4s cubic-bezier(0.34,1.26,0.64,1), box-shadow 0.4s ease, border-color 0.3s',
      }}
      whileHover={{ y: -8 }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.6), 0 4px 16px rgba(255,69,0,0.2)'
        e.currentTarget.style.borderColor = 'rgba(255,69,0,0.4)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(255,69,0,0.12)'
      }}
    >
      {/* Top badges */}
      <div className="flex items-center justify-between px-4 pt-4 pb-0">
        <span className="font-ar font-black text-white px-2.5 py-1"
          style={{ background: '#ff4500', fontSize: '0.72rem' }}>
          -{discount}%
        </span>
        <span className="font-ar text-white/30 px-2.5 py-1"
          style={{ border: '1px solid rgba(255,255,255,0.08)', fontSize: '0.68rem' }}>
          {isRtl ? `وفّر $${save}` : `Save $${save}`}
        </span>
      </div>

      {/* Image */}
      <div className="relative flex items-end justify-center px-6 pt-4 pb-3 overflow-hidden" style={{ height: 220 }}>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 rounded-full blur-2xl pointer-events-none"
          style={{ background: 'rgba(255,69,0,0.12)' }} />
        <motion.img
          src={deal.image}
          alt={deal.name}
          className="relative z-10 object-contain object-bottom"
          style={{ height: '170px', maxWidth: '130px', filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.7))' }}
          whileHover={{ y: -10, scale: 1.06 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Info */}
      <div className="px-4 pb-5 flex flex-col gap-2.5 flex-1"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="pt-3">
          <p className="font-ar font-bold uppercase tracking-wider" style={{ fontSize: '0.62rem', color: '#ff4500' }}>
            {deal.brand}
          </p>
          <p className="font-ar font-bold text-white leading-snug mt-0.5" style={{ fontSize: '1rem' }}>
            {isRtl ? deal.nameAr : deal.name}
          </p>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <FontAwesomeIcon key={i} icon={faStar}
                style={{ fontSize: '0.58rem', color: i < Math.round(deal.rating) ? '#ff4500' : 'rgba(255,255,255,0.12)' }}
              />
            ))}
          </div>
          <span className="font-ar text-white/30" style={{ fontSize: '0.68rem' }}>
            ({deal.reviews.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="font-display font-bold text-white" style={{ fontSize: '1.5rem' }}>${deal.deal}</span>
          <span className="font-ar line-through text-white/25" style={{ fontSize: '0.85rem' }}>${deal.original}</span>
        </div>

        {/* Add button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className="w-full flex items-center justify-center gap-2 font-ar font-bold transition-all duration-300"
          style={{
            background: added ? '#16a34a' : 'rgba(255,69,0,0.1)',
            color: added ? '#fff' : '#ff4500',
            border: `1.5px solid ${added ? '#16a34a' : 'rgba(255,69,0,0.3)'}`,
            padding: '11px 16px',
            fontSize: '0.82rem',
          }}
          onMouseEnter={e => { if (!added) { e.currentTarget.style.background = '#ff4500'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#ff4500' } }}
          onMouseLeave={e => { if (!added) { e.currentTarget.style.background = 'rgba(255,69,0,0.1)'; e.currentTarget.style.color = '#ff4500'; e.currentTarget.style.borderColor = 'rgba(255,69,0,0.3)' } }}
        >
          <FontAwesomeIcon icon={added ? faCheck : faShoppingBag} style={{ fontSize: '0.8rem' }} />
          {added ? (isRtl ? '✓ تمت الإضافة' : '✓ Added!') : (isRtl ? 'أضف للحقيبة' : 'Add to Bag')}
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function HotDeals() {
  const { lang } = useLang()
  const isRtl = lang === 'ar'
  const time = useCountdown()
  const [page, setPage] = useState(0)
  const itemsPerPage = 4
  const totalPages = Math.ceil(deals.length / itemsPerPage)
  const visible = deals.slice(page * itemsPerPage, (page + 1) * itemsPerPage)

  const goNext = () => setPage(p => (p + 1) % totalPages)
  const goPrev = () => setPage(p => (p - 1 + totalPages) % totalPages)

  return (
    <section className="py-20 relative overflow-hidden" id="deals"
      style={{ background: 'linear-gradient(180deg, #060d14 0%, #0b1824 50%, #060d14 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,69,0,0.4), transparent)' }} />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-5"
        style={{ background: 'radial-gradient(circle, #ff4500, transparent 70%)', transform: 'translate(30%, -30%)' }} />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-14">
          <motion.div initial={{ opacity: 0, x: isRtl ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2.5 mb-4 px-4 py-2"
              style={{ background: 'rgba(255,69,0,0.08)', border: '1px solid rgba(255,69,0,0.2)' }}>
              <FontAwesomeIcon icon={faTag} className="text-orange" style={{ fontSize: '0.85rem', color: '#ff4500' }} />
              <span className="font-ar font-bold uppercase tracking-widest" style={{ fontSize: '0.68rem', color: '#ff4500' }}>
                {isRtl ? 'عروض متاحة' : 'Available Deals'}
              </span>
            </div>
            <h2 className={`text-white mb-3 ${isRtl ? 'font-ar font-black' : 'font-display'}`}
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', lineHeight: 1.08 }}>
              {isRtl ? 'عروض ' : 'Special '}<span className="orange-text">{isRtl ? 'مميزة' : 'Offers'}</span>
            </h2>
            <p className="font-ar text-white/35 max-w-md" style={{ fontSize: '0.92rem', lineHeight: 1.7 }}>
              {isRtl
                ? 'خصومات استثنائية على أرقى عطور العالم. الكميات محدودة.'
                : 'Exceptional savings on the world\'s finest fragrances. Limited quantities.'}
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Countdown */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="flex flex-col items-center gap-3 px-6 py-5"
              style={{ background: '#0e1f2f', border: '1px solid rgba(255,69,0,0.2)' }}
            >
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faClock} style={{ color: '#ff4500', fontSize: '0.85rem' }} />
                <span className="font-ar text-white/40 uppercase tracking-widest" style={{ fontSize: '0.62rem' }}>
                  {isRtl ? 'العرض ينتهي' : 'Ends In'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {[['H', time.h], ['M', time.m], ['S', time.s]].map(([label, val]) => (
                  <div key={label} className="flex flex-col items-center gap-1">
                    <div className="font-display font-bold flex items-center justify-center tabular-nums"
                      style={{ width: 52, height: 52, background: '#ff4500', color: '#fff', fontSize: '1.5rem' }}>
                      {pad(val)}
                    </div>
                    <span className="font-ar text-white/30 uppercase" style={{ fontSize: '0.58rem', letterSpacing: '0.3em' }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pagination controls */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <button onClick={goPrev}
                  className="w-10 h-10 flex items-center justify-center transition-all"
                  style={{ border: '1px solid rgba(255,69,0,0.25)', color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#ff4500'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
                >
                  <FontAwesomeIcon icon={isRtl ? faArrowRight : faArrowLeft} style={{ fontSize: '0.85rem' }} />
                </button>
                <span className="font-ar text-white/30 text-sm tabular-nums">{page + 1} / {totalPages}</span>
                <button onClick={goNext}
                  className="w-10 h-10 flex items-center justify-center transition-all"
                  style={{ border: '1px solid rgba(255,69,0,0.25)', color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#ff4500'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
                >
                  <FontAwesomeIcon icon={isRtl ? faArrowLeft : faArrowRight} style={{ fontSize: '0.85rem' }} />
                </button>
              </div>
              <div className="flex gap-1.5 justify-center">
                {[...Array(totalPages)].map((_, i) => (
                  <button key={i} onClick={() => setPage(i)}
                    className="transition-all duration-300"
                    style={{ height: 3, width: i === page ? 24 : 8, background: i === page ? '#ff4500' : 'rgba(255,255,255,0.15)' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {visible.map((deal, i) => (
              <DealCard key={deal.name} deal={deal} index={i} isRtl={isRtl} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-12">
          <Link to="/products">
            <button className="btn-outline-orange font-ar inline-flex items-center gap-2">
              {isRtl ? 'عرض كل العروض' : 'View All Deals'}
              <FontAwesomeIcon icon={isRtl ? faArrowLeft : faArrowRight} style={{ fontSize: '0.82rem' }} />
            </button>
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,69,0,0.4), transparent)' }} />
    </section>
  )
}
