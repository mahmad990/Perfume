import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from './ProductCard'

// Men images
import sauvageImg from '../assets/images/download.jfif'
import creedImg from '../assets/images/creed_aventus.jfif'
import diorHommeImg from '../assets/images/dior_homme.jfif'
import tomFordImg from '../assets/images/download__1_.jfif'
import cr7GameOnImg from '../assets/images/cr7_shoot.jfif'
import cr7LegacyImg from '../assets/images/cr7_legacy.jfif'
import mauboussinImg from '../assets/images/new_download__6_.jfif'
import lamborghiniImg from '../assets/images/new_download__5_.jfif'

// Women images
import armaniSiImg from '../assets/images/armani_si.jfif'
import lancomeImg from '../assets/images/new_download__2_.jfif'
import roseImg from '../assets/images/new_download__3_.jfif'
import crystalImg from '../assets/images/new_download__4_.jfif'

const menProducts = [
  { image: sauvageImg, name: 'Sauvage Eau Forte', brand: 'Dior', price: '$195', badge: 'Bestseller', rating: 4.9 },
  { image: creedImg, name: 'Aventus', brand: 'Creed', price: '$385', rating: 4.9 },
  { image: diorHommeImg, name: 'Homme Intense', brand: 'Dior', price: '$165', badge: 'New', rating: 4.8 },
  { image: tomFordImg, name: 'Ombré Leather', brand: 'Tom Ford', price: '$295', rating: 4.8 },
  { image: cr7GameOnImg, name: 'CR7 Game On', brand: 'Cristiano Ronaldo', price: '$89', badge: 'Hot', rating: 4.6 },
  { image: cr7LegacyImg, name: 'CR7 Legacy', brand: 'Cristiano Ronaldo', price: '$79', originalPrice: '$110', rating: 4.5 },
  { image: mauboussinImg, name: 'Cristal Oud', brand: 'Mauboussin', price: '$145', rating: 4.7 },
  { image: lamborghiniImg, name: 'Huracan', brand: 'Lamborghini', price: '$99', badge: 'New', rating: 4.6 },
]

const womenProducts = [
  { image: armaniSiImg, name: 'Sì Intense', brand: 'Giorgio Armani', price: '$175', badge: 'Bestseller', rating: 4.9 },
  { image: lancomeImg, name: 'Trésor Midnight Rose', brand: 'Lancôme', price: '$145', badge: 'Iconic', rating: 4.8 },
  { image: roseImg, name: 'Rose Elixir', brand: 'AURA Maison', price: '$195', badge: 'Exclusive', rating: 5.0 },
  { image: crystalImg, name: 'Crystal Flame', brand: 'AURA Maison', price: '$220', badge: 'New', rating: 4.9 },
]

export default function GenderToggle() {
  const [active, setActive] = useState('men')

  const products = active === 'men' ? menProducts : womenProducts

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header with toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p className="section-label mb-3">✦ Shop By</p>
            <h2 className="section-title">
              Our <em className="gold-text not-italic">
                {active === 'men' ? "Men's" : "Women's"}
              </em> Collection
            </h2>
          </div>

          {/* Gender toggle pill */}
          <div className="relative flex bg-white border border-cream-dark p-1 w-fit">
            {/* Sliding indicator */}
            <motion.div
              layout
              className="absolute top-1 bottom-1 bg-ink"
              style={{
                width: 'calc(50% - 4px)',
                left: active === 'men' ? '4px' : 'calc(50%)',
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            />
            {['men', 'women'].map(g => (
              <button
                key={g}
                onClick={() => setActive(g)}
                className={`relative z-10 px-8 py-2.5 font-body text-[10px] tracking-[0.3em] uppercase font-medium transition-colors duration-300 ${
                  active === g ? 'text-gold-light' : 'text-charcoal'
                }`}
              >
                {g === 'men' ? '♂ Men' : '♀ Women'}
              </button>
            ))}
          </div>
        </div>

        {/* Products grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {products.map((p, i) => (
              <ProductCard key={p.name} {...p} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
