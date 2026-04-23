import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSearch, faTimes, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../context/LangContext'
import { useCart } from '../context/CartContext'

// Import a few images for search preview
import sauvageImg from '../assets/images/download__5_.jfif'
import creedImg from '../assets/images/creed_aventus.jfif'
import armaniSiImg from '../assets/images/armani_si.jfif'
import cocoImg from '../assets/images/coco_chanel.jfif'
import jpgScandalImg from '../assets/images/jpg_scandal2.jfif'
import temptationImg from '../assets/images/temptation.jfif'
import valentinGreenImg from '../assets/images/valentino_green.jfif'
import diorFahrenheitImg from '../assets/images/dior_fahrenheit.jfif'
import khamrahImg from '../assets/images/khamrah.jfif'
import lvFleurImg from '../assets/images/lv_fleur.jfif'
import burberryImg from '../assets/images/burberry_goddess.jfif'
import zaraAmberImg from '../assets/images/zara_amber.jfif'
import versaceFlameImg from '../assets/images/versace_flame2.jfif'
import agroImg from '../assets/images/aghori.jfif'
import tomLeatherImg from '../assets/images/tomford_leather2.jfif'
import tukanImg from '../assets/images/tukan.jfif'

const ALL_PRODUCTS = [
  { image: sauvageImg,     name: 'Sauvage Elixir',         nameAr: 'سوفاج إليكسير',       brand: 'Dior',              price: '$245', gender: 'men' },
  { image: creedImg,       name: 'Aventus',                nameAr: 'أفينتوس',              brand: 'Creed',             price: '$299', gender: 'men' },
  { image: jpgScandalImg,  name: 'Scandal Absolu',         nameAr: 'سكاندال أبسولو',       brand: 'Jean Paul Gaultier',price: '$175', gender: 'men' },
  { image: temptationImg,  name: 'Temptation EDP',         nameAr: 'تيمبتيشن',             brand: 'Temptation',        price: '$129', gender: 'men' },
  { image: diorFahrenheitImg, name: 'Fahrenheit',          nameAr: 'فارنهايت',             brand: 'Dior',              price: '$145', gender: 'men' },
  { image: khamrahImg,     name: 'Khamrah Qahwa',          nameAr: 'خمرة قهوة',            brand: 'Lattafa',           price: '$89',  gender: 'men' },
  { image: agroImg,        name: 'Aghori Extrait',         nameAr: 'أغوري',                brand: 'Em5',               price: '$195', gender: 'men' },
  { image: tomLeatherImg,  name: 'Ombré Leather',          nameAr: 'أومبري ليذر',          brand: 'Tom Ford',          price: '$219', gender: 'men' },
  { image: versaceFlameImg,name: 'Eros Flame',             nameAr: 'إيروس فليم',           brand: 'Versace',           price: '$125', gender: 'men' },
  { image: zaraAmberImg,   name: 'Tender Amber Intense',   nameAr: 'تندر أمبر إنتنس',      brand: 'Zara',              price: '$45',  gender: 'men' },
  { image: tukanImg,       name: 'Vanilla Sky',            nameAr: 'فانيلا سكاي',          brand: 'Tukan',             price: '$115', gender: 'men' },
  { image: armaniSiImg,    name: 'Sì Intense',             nameAr: 'سي إنتنس',             brand: 'Giorgio Armani',    price: '$149', gender: 'women' },
  { image: cocoImg,        name: 'Coco Mademoiselle',      nameAr: 'كوكو مادموازيل',       brand: 'Chanel',            price: '$195', gender: 'women' },
  { image: valentinGreenImg, name: 'Born In Roma Green',   nameAr: 'بورن إن روما جرين',   brand: 'Valentino',         price: '$165', gender: 'women' },
  { image: lvFleurImg,     name: 'Fleur du Désert',        nameAr: 'فلور دو ديزير',        brand: 'Louis Vuitton',     price: '$390', gender: 'women' },
  { image: burberryImg,    name: 'Goddess',                nameAr: 'جودس',                 brand: 'Burberry',          price: '$155', gender: 'women' },
]

export default function SearchBar({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const { lang } = useLang()
  const { addToCart } = useCart()
  const isRtl = lang === 'ar'

  useEffect(() => {
    if (isOpen) { setTimeout(() => inputRef.current?.focus(), 100) }
    else { setQuery(''); setResults([]) }
  }, [isOpen])

  const handleSearch = (val) => {
    setQuery(val)
    if (!val.trim()) { setResults([]); return }
    const q = val.toLowerCase()
    const found = ALL_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.nameAr.includes(q) ||
      p.brand.toLowerCase().includes(q)
    )
    setResults(found.slice(0, 8))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex flex-col"
          style={{ background: 'rgba(6,13,20,0.97)', backdropFilter: 'blur(20px)' }}
        >
          {/* Search input */}
          <div className="max-w-3xl mx-auto w-full px-5 pt-16 pb-8">
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 400, damping: 30 }}
            >
              <p className="font-ar text-center text-white/30 uppercase tracking-widest text-xs mb-6">
                {isRtl ? 'ابحث في مجموعتنا' : 'Search our collection'}
              </p>
              <div className="search-bar">
                <FontAwesomeIcon icon={faSearch} className="text-orange ms-5 shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={e => handleSearch(e.target.value)}
                  placeholder={isRtl ? 'اسم العطر، الماركة...' : 'Fragrance name, brand...'}
                  className="font-ar text-xl"
                  style={{ padding: '18px 20px', fontSize: '1.15rem' }}
                />
                {query && (
                  <button onClick={() => handleSearch('')} className="me-4 text-white/30 hover:text-white transition-colors">
                    <FontAwesomeIcon icon={faTimes} />
                  </button>
                )}
              </div>
            </motion.div>

            {/* Results */}
            <AnimatePresence>
              {results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-6 space-y-2"
                >
                  <p className="font-ar text-white/30 text-xs uppercase tracking-widest mb-4">
                    {results.length} {isRtl ? 'نتيجة' : 'results'}
                  </p>
                  {results.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 p-4 cursor-pointer group transition-all"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,69,0,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,69,0,0.25)' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)' }}
                      onClick={() => onClose()}
                    >
                      <div className="w-16 h-16 flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <img src={item.image} alt={item.name} className="h-14 w-auto object-contain"
                          style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.6))' }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-ar font-bold text-orange text-xs uppercase tracking-wider mb-0.5">{item.brand}</p>
                        <p className="font-ar font-bold text-white text-base truncate">{isRtl ? item.nameAr : item.name}</p>
                        <p className="font-ar text-white/30 text-xs">{item.gender === 'men' ? (isRtl ? 'رجالي' : "Men's") : (isRtl ? 'حريمي' : "Women's")}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-display font-bold text-white text-lg">{item.price}</span>
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={e => { e.stopPropagation(); addToCart(item, 1) }}
                          className="btn-orange text-xs px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ padding: '8px 16px', fontSize: '0.78rem' }}
                        >
                          {isRtl ? 'أضف' : 'Add'}
                        </motion.button>
                        <FontAwesomeIcon icon={faArrowRight} className={`text-white/20 group-hover:text-orange transition-colors ${isRtl ? 'rotate-180' : ''}`} />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* No results */}
            {query && results.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-14">
                <div className="text-5xl mb-4">🔍</div>
                <p className="font-ar text-white/30 text-lg">{isRtl ? 'لا توجد نتائج لـ' : 'No results for'} "{query}"</p>
                <p className="font-ar text-white/20 text-sm mt-2">{isRtl ? 'جرّب كلمة أخرى' : 'Try a different keyword'}</p>
              </motion.div>
            )}

            {/* Popular searches when empty */}
            {!query && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-10">
                <p className="font-ar text-white/30 text-xs uppercase tracking-widest mb-5">{isRtl ? 'بحث شائع' : 'Popular searches'}</p>
                <div className="flex flex-wrap gap-3">
                  {(isRtl
                    ? ['سوفاج', 'أفينتوس', 'كوكو شانيل', 'فالنتينو', 'تيمبتيشن', 'ديور', 'عود']
                    : ['Sauvage', 'Aventus', 'Coco Chanel', 'Valentino', 'Dior', 'Tom Ford', 'Oud']
                  ).map(term => (
                    <button key={term} onClick={() => handleSearch(term)}
                      className="font-ar font-semibold px-4 py-2 transition-all hover:bg-orange hover:text-white"
                      style={{ background: 'rgba(255,69,0,0.08)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,69,0,0.15)', fontSize: '0.85rem' }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Close button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            onClick={onClose}
            className="absolute top-6 flex items-center gap-2 font-ar font-semibold transition-colors"
            style={{ [isRtl ? 'left' : 'right']: 24, color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ff4500'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
          >
            <FontAwesomeIcon icon={faTimes} />
            {isRtl ? 'إغلاق' : 'Close'}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
