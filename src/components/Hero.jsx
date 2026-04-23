import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faChevronLeft, faChevronRight, faStar } from '@fortawesome/free-solid-svg-icons'
import { useState, useEffect } from 'react'

import sauvageElixirImg from '../assets/images/download__5_.jfif'
import cr7GameOnImg from '../assets/images/cr7_shoot.jfif'
import armaniSiImg from '../assets/images/armani_si.jfif'
import crystalImg from '../assets/images/new_download__4_.jfif'

const slides = [
  {
    image: sauvageElixirImg,
    label: '⭐ Featured · Dior Paris',
    title: 'Sauvage',
    titleAccent: 'Elixir',
    sub: 'Eau de Parfum Intense',
    desc: 'The most intense version of Sauvage — a fragrance that redefines masculinity with its rare ambroxan and lavender accord.',
    price: '$245',
    badge: 'Bestseller',
    bg: 'from-slate-50 via-cream to-blue-50/30',
    accentColor: '#1a1a2e',
  },
  {
    image: cr7GameOnImg,
    label: '🔥 New Arrival · Cristiano Ronaldo',
    title: 'CR7',
    titleAccent: 'Game On',
    sub: 'Eau de Toilette',
    desc: 'Bold, confident, unstoppable — just like the man himself. CR7 Game On is the scent of champions.',
    price: '$89',
    badge: 'New',
    bg: 'from-stone-50 via-cream to-amber-50/20',
    accentColor: '#1a1020',
  },
  {
    image: armaniSiImg,
    label: '✨ Women\'s Exclusive · Giorgio Armani',
    title: 'Sì',
    titleAccent: 'Intense',
    sub: 'Eau de Parfum',
    desc: 'An intensified declaration of modern femininity. The iconic Sì bottle in its most seductive, sensual form.',
    price: '$175',
    badge: 'For Her',
    bg: 'from-pink-50/30 via-cream to-rose-50/20',
    accentColor: '#2d0d0d',
  },
  {
    image: crystalImg,
    label: '💎 AURA Exclusive · Maison de Parfum',
    title: 'Crystal',
    titleAccent: 'Flame',
    sub: 'Extrait de Parfum',
    desc: 'Our signature creation — a mesmerizing blend of rare oud, crystal amber and golden iris. Only 200 pieces available.',
    price: '$220',
    badge: 'Exclusive',
    bg: 'from-amber-50/30 via-cream to-yellow-50/10',
    accentColor: '#3d2008',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] } }),
}

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = (dir) => {
    setDirection(dir)
    setCurrent(c => (c + dir + slides.length) % slides.length)
  }

  useEffect(() => {
    const id = setInterval(() => go(1), 6000)
    return () => clearInterval(id)
  }, [])

  const slide = slides[current]

  return (
    <section className={`relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br ${slide.bg} transition-all duration-700`}>

      {/* Decorative rings */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
        {[700, 540, 380].map((s, i) => (
          <div key={s} className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full border border-gold/8"
            style={{ width: s, height: s, right: -s / 4 }}
          />
        ))}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 rounded-full bg-gold/5"
          style={{ right: -36 }}
        />
      </div>

      {/* Side indicators */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3 z-20">
        <div className="w-px h-20 bg-gold/15" />
        <span className="font-body text-[7px] tracking-[0.55em] uppercase text-mist/40 rotate-90 whitespace-nowrap">Paris · Milano · London</span>
        <div className="w-px h-20 bg-gold/15" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-16 pb-12">
        <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[70vh]">

          {/* Text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current + '-text'}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
              transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-3 mb-7">
                <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 px-4 py-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => <FontAwesomeIcon key={i} icon={faStar} className="text-gold text-[8px]" />)}
                  </div>
                  <span className="font-body text-[8px] tracking-[0.35em] uppercase text-charcoal font-medium">{slide.badge}</span>
                </div>
                <span className="font-body text-[9px] tracking-[0.25em] uppercase text-mist">{slide.label.replace(/^[^\s]+\s/, '')}</span>
              </div>

              {/* Title */}
              <h1 className="font-display font-light leading-[1.0] text-ink mb-2" style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}>
                {slide.title}<br />
                <span className="gold-text italic">{slide.titleAccent}</span>
              </h1>

              {/* Sub label */}
              <p className="font-body text-[10px] tracking-[0.45em] uppercase text-mist mb-5">{slide.sub}</p>

              {/* Separator */}
              <div className="gold-sep mb-6" />

              {/* Desc */}
              <p className="font-body font-light text-charcoal/65 text-[0.93rem] leading-[1.85] max-w-md mb-8">
                {slide.desc}
              </p>

              {/* Price + CTA */}
              <div className="flex flex-wrap items-center gap-5 mb-10">
                <div>
                  <p className="font-body text-[8px] tracking-[0.35em] uppercase text-gold mb-0.5">Starting from</p>
                  <p className="font-display text-4xl font-light text-ink">{slide.price}</p>
                </div>
                <Link to="/products">
                  <button className="btn-primary">
                    <span className="flex items-center gap-2">
                      Shop Now <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
                    </span>
                  </button>
                </Link>
                <Link to="/products#deals">
                  <button className="btn-outline-dark">Hot Deals</button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-7 border-t border-cream-dark">
                {[['200+', 'Fragrances'], ['50K+', 'Clients'], ['15yr', 'Heritage']].map(([num, lbl]) => (
                  <div key={lbl}>
                    <p className="font-display text-2xl gold-text font-semibold leading-none">{num}</p>
                    <p className="font-body text-[8px] tracking-[0.3em] uppercase text-mist mt-1">{lbl}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottle */}
          <div className="hidden lg:flex justify-center items-center relative min-h-[540px]">
            {/* Glow */}
            <div className="absolute w-72 h-72 rounded-full bg-gold/10 blur-3xl" />

            <AnimatePresence mode="wait">
              <motion.img
                key={current + '-img'}
                src={slide.image}
                alt={slide.title}
                initial={{ opacity: 0, scale: 0.85, x: direction > 0 ? 60 : -60 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.85, x: direction > 0 ? -60 : 60 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="hero-bottle relative z-10"
              />
            </AnimatePresence>

            {/* Floating card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current + '-card'}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: 0.3 }}
                className="absolute top-10 -right-2 bg-white border border-cream-dark shadow-xl px-5 py-4 z-20"
              >
                <p className="font-body text-[8px] tracking-[0.4em] uppercase text-gold mb-1">⭐ Featured</p>
                <p className="font-display text-lg font-light text-ink">{slide.title} {slide.titleAccent}</p>
                <p className="font-body text-[10px] text-mist mt-0.5">{slide.sub} · {slide.price}</p>
              </motion.div>
            </AnimatePresence>

            {/* Stock badge */}
            <div className="absolute bottom-8 left-0 bg-ink text-white px-5 py-3 z-20 flex items-center gap-3">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-white/60">In Stock · Free Shipping</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-5 z-20">
        <button onClick={() => go(-1)} className="w-9 h-9 border border-cream-dark bg-white/80 hover:border-gold hover:bg-white flex items-center justify-center text-charcoal hover:text-gold transition-all duration-300">
          <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
              className={`h-[3px] transition-all duration-400 ${i === current ? 'bg-gold w-8' : 'bg-cream-dark w-3 hover:bg-gold/40'}`}
            />
          ))}
        </div>
        <button onClick={() => go(1)} className="w-9 h-9 border border-cream-dark bg-white/80 hover:border-gold hover:bg-white flex items-center justify-center text-charcoal hover:text-gold transition-all duration-300">
          <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
        </button>
      </div>

      {/* Slide number */}
      <div className="absolute bottom-10 right-8 hidden md:block z-20">
        <span className="font-display text-5xl font-light text-ink/4">{String(current + 1).padStart(2, '0')}</span>
      </div>
    </section>
  )
}
