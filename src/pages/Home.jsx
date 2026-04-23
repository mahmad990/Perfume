import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faArrowLeft, faStar, faShield, faTruck, faGem, faAward, faFire } from '@fortawesome/free-solid-svg-icons'
import ProductCard from '../components/ProductCard'
import HotDeals from '../components/HotDeals'
import ReviewCard from '../components/ReviewCard'
import BrandsCarousel from '../components/BrandsCarousel'
import { useLang } from '../context/LangContext'
import CinematicVideo from '../components/CinematicVideo'
import BrandsShowcase from '../components/BrandsShowcase'

// Images
import sauvageImg from '../assets/images/download__5_.jfif'
import creedImg from '../assets/images/creed_aventus.jfif'
import diorHommeImg from '../assets/images/dior_homme.jfif'
import tomFordImg from '../assets/images/download__1_.jfif'
import cr7Img from '../assets/images/cr7_shoot.jfif'
import armaniSiImg from '../assets/images/armani_si.jfif'
import roseImg from '../assets/images/new_download__3_.jfif'
import lancomeImg from '../assets/images/new_download__2_.jfif'
import diorParfumImg from '../assets/images/dior_parfum.jfif'
import bellavitaImg from '../assets/images/bellavita.jfif'
import jpgImg from '../assets/images/jpg_le_beau.jfif'
import ferrariImg from '../assets/images/ferrari_black.jfif'
import heroSmokeImg from '../assets/images/new_dl1.jfif'
import ghazalHeroImg from '../assets/images/ghazal_world.jfif'
import givenchyHeroImg from '../assets/images/givenchy_gentleman.jfif'
import baghazalHeroImg from '../assets/images/baghazal.jfif'
import alFareedImg from '../assets/images/al_fareed.jfif'
import wildStoneImg from '../assets/images/wild_stone.jfif'
import blueImg from '../assets/images/arabian_blue.jfif'
import oudarabiaImg from '../assets/images/new_dl2.jfif'
import hawasImg from '../assets/images/download__2_.jfif'
import blogImg1 from '../assets/images/blog_img1.jfif'
import blogImg2 from '../assets/images/blog_img2.jfif'
import blogImg3 from '../assets/images/valentino_fire.jfif'
import bgHeroImg from '../assets/images/mindai_flow.jfif'

// ─── Hero slides ───────────────────────────────────────────────────────────
const heroSlides = [
  { image: bellavitaImg, nameEn: 'CEO Man EDP', nameAr: 'سيو مان', brand: 'Bellavita', price: '$125', badge: 'Bestseller' },
  { image: ghazalHeroImg, nameEn: 'Ghazal World', nameAr: 'غزال وورلد', brand: 'Ghazal', price: '$119', badge: 'New' },
  { image: alFareedImg, nameEn: 'Al Fareed', nameAr: 'الفريد', brand: 'Arabian Oud', price: '$295', badge: 'Exclusive' },
  { image: givenchyHeroImg, nameEn: 'Gentleman Réserve', nameAr: 'جنتلمان ريزيرف', brand: 'Givenchy', price: '$189', badge: 'Iconic' },
  { image: baghazalHeroImg, nameEn: 'Baghazal Essence', nameAr: 'باغازال', brand: 'Al Maghfar', price: '$245', badge: 'Exclusive' },
]

// ─── Men products ─────────────────────────────────────────────────────────
const menProducts = [
  { image: sauvageImg, name: 'Sauvage Elixir', nameAr: 'سوفاج إليكسير', brand: 'Dior', price: '$245', badge: 'Bestseller', rating: 4.9 },
  { image: creedImg, name: 'Aventus', nameAr: 'أفينتوس', brand: 'Creed', price: '$299', originalPrice: '$385', rating: 4.9 },
  { image: diorHommeImg, name: 'Homme Intense', nameAr: 'أوم إنتنس', brand: 'Dior', price: '$165', badge: 'New', rating: 4.8 },
  { image: tomFordImg, name: 'Ombré Leather', nameAr: 'أومبري ليذر', brand: 'Tom Ford', price: '$219', originalPrice: '$295', rating: 4.8 },
  { image: cr7Img, name: 'CR7 Game On', nameAr: 'كريستيانو رونالدو جيم أون', brand: 'CR7', price: '$89', badge: 'Hot', rating: 4.6 },
  { image: bellavitaImg, name: 'CEO Man', nameAr: 'سيو مان', brand: 'Bellavita', price: '$125', rating: 4.7 },
  { image: jpgImg, name: 'Le Beau Le Parfum', nameAr: 'لو بو', brand: 'Jean Paul Gaultier', price: '$185', badge: 'New', rating: 4.8 },
  { image: ferrariImg, name: 'Ferrari Black', nameAr: 'فيراري بلاك', brand: 'Ferrari', price: '$99', rating: 4.5 },
]

// ─── Women products ────────────────────────────────────────────────────────
const womenProducts = [
  { image: armaniSiImg, name: 'Sì Intense', nameAr: 'سي إنتنس', brand: 'Giorgio Armani', price: '$149', originalPrice: '$175', badge: 'Bestseller', rating: 4.9 },
  { image: lancomeImg, name: 'Trésor Midnight Rose', nameAr: 'تريزور ميدنايت روز', brand: 'Lancôme', price: '$145', badge: 'Iconic', rating: 4.8 },
  { image: roseImg, name: 'Rose Elixir', nameAr: 'روز إليكسير', brand: 'AURA Maison', price: '$195', badge: 'Exclusive', rating: 5.0 },
  { image: blueImg, name: 'Arabian Blue', nameAr: 'الأزرق العربي', brand: 'Oriental Essence', price: '$175', badge: 'New', rating: 4.8 },
]

// ─── Reviews ────────────────────────────────────────────────────────────────
const reviews = [
  { name: 'أحمد محمد', nameEn: 'Ahmed M.', role: 'عميل موثّق', roleEn: 'Verified Buyer', comment: 'سوفاج إليكسير تحفة فنية حقيقية. الثبات لا يصدق — لا يزال عطره يظهر بعد ١٢ ساعة.', commentEn: 'Sauvage Elixir is an absolute masterpiece. The longevity is incredible — still smelling it 12 hours later.', rating: 5 },
  { name: 'سارة الأمين', nameEn: 'Sarah A.', role: 'مجمّعة عطور', roleEn: 'Fragrance Collector', comment: 'الكريد أفينتوس الذي حصلت عليه أصيل تماماً. التعبئة لا تشوبها شائبة. AURA هي وجهتي المفضلة.', commentEn: 'Creed Aventus I received was perfectly authentic. Packaging impeccable. AURA is my go-to.', rating: 5 },
  { name: 'خالد العمري', nameEn: 'Khaled O.', role: 'عميل موثّق', roleEn: 'Verified Buyer', comment: 'الفريد من العود العربي — رائحة تجعلك ملكاً. جودة استثنائية وخدمة عملاء لا مثيل لها.', commentEn: 'Al Fareed from Arabian Oud — a scent that makes you royalty. Exceptional quality, unmatched service.', rating: 5 },
]

const features = [
  { icon: faShield, enTitle: '100% Authentic', arTitle: '١٠٠٪ أصيل', enDesc: 'Every fragrance verified directly from brands.', arDesc: 'كل عطر موثّق مباشرةً من الماركة.' },
  { icon: faTruck, enTitle: 'Free Shipping', arTitle: 'شحن مجاني', enDesc: 'On orders over $150 worldwide.', arDesc: 'للطلبات فوق ١٥٠$ لجميع أنحاء العالم.' },
  { icon: faAward, enTitle: 'Expert Curation', arTitle: 'انتقاء متخصص', enDesc: 'Hand-picked by fragrance specialists.', arDesc: 'اختيار يدوي من متخصصين في العطور.' },
  { icon: faGem, enTitle: 'Luxury Packaging', arTitle: 'تغليف فاخر', enDesc: 'Every order in signature gift packaging.', arDesc: 'كل طلب في تغليف هدايا مميز.' },
]

export default function Home() {
  const { lang, t } = useLang()
  const [genderTab, setGenderTab] = useState('men')
  const [heroIdx, setHeroIdx] = useState(0)
  const [dir, setDir] = useState(1)

  const slide = heroSlides[heroIdx]
  const goSlide = (d) => { setDir(d); setHeroIdx(i => (i + d + heroSlides.length) % heroSlides.length) }
  const isRtl = lang === 'ar'

  return (
    <main style={{ background: '#001621' }}>

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* BG */}
        <div className="absolute inset-0">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #001621 0%, #002030 50%, #00293d 100%)' }} />
          {/* Animated orange orb */}
          <motion.div
            className="absolute rounded-full"
            style={{ width: 600, height: 600, top: '10%', right: isRtl ? 'auto' : '-10%', left: isRtl ? '-10%' : 'auto', background: 'radial-gradient(circle, rgba(255,65,3,0.12) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 w-full pt-16 pb-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[70vh]">

            {/* Text */}
            <AnimatePresence mode="wait">
              <motion.div key={heroIdx + '-txt'}
                initial={{ opacity: 0, x: (isRtl ? -1 : 1) * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: (isRtl ? 1 : -1) * 40 }}
                transition={{ duration: 0.55 }}
              >
                {/* Label */}
                <div className="section-label mb-6">
                  ✦ {isRtl ? t.hero.label : 'The Art of Scent'}
                </div>

                {/* Title */}
                <h1 className={isRtl ? 'font-ar font-bold' : 'font-display'} style={{
                  fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
                  lineHeight: 1.05,
                  color: '#fff',
                  marginBottom: '0.5rem',
                }}>
                  {isRtl ? (slide.nameAr || slide.nameEn) : slide.nameEn}
                </h1>
                <p className="font-ar font-semibold" style={{ fontSize: '1.1rem', color: '#ff4103', marginBottom: '1.5rem' }}>
                  {slide.brand}
                </p>

                <div className="orange-sep mb-6" />

                <p className="font-ar" style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, maxWidth: '420px', marginBottom: '2.5rem' }}>
                  {isRtl ? t.hero.desc : 'Discover scents that transcend time. Crafted for those who define their own narrative.'}
                </p>

                {/* Price + CTA */}
                <div className="flex flex-wrap items-center gap-6 mb-10">
                  <div>
                    <p className="font-ar" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 4 }}>
                      {isRtl ? t.hero.from : 'Starting from'}
                    </p>
                    <p className="font-display font-bold" style={{ fontSize: '2.2rem', color: '#fff' }}>{slide.price}</p>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    <Link to="/products"><button className="btn-orange font-ar">{isRtl ? t.hero.cta1 : 'Shop Collection'}</button></Link>
                    <Link to="/products"><button className="btn-outline-white font-ar">{isRtl ? t.hero.cta2 : 'Available Deals'}</button></Link>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-8 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  {[['200+', isRtl ? 'عطر' : 'Fragrances'], ['50K+', isRtl ? 'عميل' : 'Clients'], ['15', isRtl ? 'سنة' : 'Years']].map(([n, l]) => (
                    <div key={l}>
                      <p className="font-display font-bold" style={{ fontSize: '1.8rem', color: '#ff4103', lineHeight: 1 }}>{n}</p>
                      <p className="font-ar" style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>{l}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottle */}
            <div className="hidden lg:flex justify-center items-center relative min-h-[520px]">
              <div className="absolute" style={{ width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,65,3,0.1) 0%, transparent 70%)' }} />
              <AnimatePresence mode="wait">
                <motion.img key={heroIdx + '-img'} src={slide.image} alt={slide.nameEn}
                  className="hero-bottle relative z-10"
                  initial={{ opacity: 0, scale: 0.85, x: dir * 60 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.85, x: dir * -60 }}
                  transition={{ duration: 0.6 }}
                />
              </AnimatePresence>
              {/* Float badge */}
              <AnimatePresence mode="wait">
                <motion.div key={heroIdx + '-badge'} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.3 }}
                  className="absolute z-20" style={{ top: 20, [isRtl ? 'left' : 'right']: -8, background: '#002030', border: '1px solid rgba(255,65,3,0.3)', padding: '12px 18px' }}
                >
                  <p className="font-ar" style={{ fontSize: '0.65rem', color: '#ff4103', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>✦ {slide.badge}</p>
                  <p className="font-ar font-bold" style={{ fontSize: '1rem', color: '#fff' }}>{isRtl ? slide.nameAr : slide.nameEn}</p>
                  <p className="font-ar" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>{slide.brand} · {slide.price}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Slider controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
          <button onClick={() => goSlide(-1)} className="w-10 h-10 flex items-center justify-center transition-all"
            style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff4103'; e.currentTarget.style.color = '#ff4103' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
          >
            <FontAwesomeIcon icon={isRtl ? faArrowRight : faArrowLeft} />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, i) => (
              <button key={i} onClick={() => { setDir(i > heroIdx ? 1 : -1); setHeroIdx(i) }}
                className="transition-all duration-300"
                style={{ height: 3, width: i === heroIdx ? 28 : 12, background: i === heroIdx ? '#ff4103' : 'rgba(255,255,255,0.2)' }}
              />
            ))}
          </div>
          <button onClick={() => goSlide(1)} className="w-10 h-10 flex items-center justify-center transition-all"
            style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff4103'; e.currentTarget.style.color = '#ff4103' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
          >
            <FontAwesomeIcon icon={isRtl ? faArrowLeft : faArrowRight} />
          </button>
        </div>
      </section>

      {/* Features bar */}
      <section style={{ background: '#002030', borderTop: '1px solid rgba(255,65,3,0.15)', borderBottom: '1px solid rgba(255,65,3,0.15)' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-x divide-white/5">
            {features.map(({ icon, enTitle, arTitle, enDesc, arDesc }) => (
              <motion.div key={enTitle} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="flex flex-col items-center text-center px-4 gap-3"
              >
                <div className="w-10 h-10 flex items-center justify-center" style={{ border: '1px solid rgba(255,65,3,0.3)', color: '#ff4103' }}>
                  <FontAwesomeIcon icon={icon} />
                </div>
                <div>
                  <p className="font-ar font-semibold text-white" style={{ fontSize: '0.9rem', marginBottom: 4 }}>{isRtl ? arTitle : enTitle}</p>
                  <p className="font-ar" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>{isRtl ? arDesc : enDesc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Men & Women Tabs */}
      <section className="py-20" style={{ background: '#001621' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-label mb-3">✦ {isRtl ? t.sections.shopBy : 'Shop By'}</p>
              <h2 className={`${isRtl ? 'font-ar font-bold' : 'section-title'}`} style={isRtl ? { fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#fff' } : {}}>
                {isRtl ? t.sections.collection : 'Collection'}
              </h2>
            </div>

            {/* Gender tabs */}
            <div className="flex" style={{ border: '1px solid rgba(255,255,255,0.1)', padding: 4, gap: 4 }}>
              {[['men', isRtl ? t.sections.men : 'Men'], ['women', isRtl ? t.sections.women : 'Women']].map(([key, label]) => (
                <button key={key} onClick={() => setGenderTab(key)}
                  className="font-ar font-semibold px-8 py-2.5 transition-all duration-300"
                  style={{ fontSize: '0.85rem', background: genderTab === key ? '#ff4103' : 'transparent', color: genderTab === key ? '#fff' : 'rgba(255,255,255,0.5)' }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={genderTab}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {(genderTab === 'men' ? menProducts : womenProducts).map((p, i) => (
                <ProductCard key={p.name} {...p} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="text-center mt-10">
            <Link to="/products">
              <button className="btn-outline-orange font-ar">{isRtl ? t.sections.viewAll : 'View All'}</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Brands */}
      <BrandsCarousel />

      {/* Brands Showcase */}
      <BrandsShowcase />

      {/* Hot Deals */}
      <HotDeals />

      {/* Reviews */}
      <section className="py-20" style={{ background: '#002030' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="section-label mb-4">✦ {isRtl ? t.sections.reviewsLabel : 'Testimonials'}</p>
            <h2 className={isRtl ? 'font-ar font-bold' : 'section-title'} style={isRtl ? { fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#fff' } : {}}>
              {isRtl ? t.sections.reviewsTitle : 'What Our Clients Say'}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <ReviewCard key={r.name} index={i}
                name={isRtl ? r.name : r.nameEn}
                role={isRtl ? r.role : r.roleEn}
                comment={isRtl ? r.comment : r.commentEn}
                rating={r.rating}
              />
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
