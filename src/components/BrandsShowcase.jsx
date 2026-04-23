import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faArrowLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'

// Brand logos / hero images — use available perfume images as brand representatives
import diorImg        from '../assets/images/dior_fahrenheit.jfif'
import creedImg       from '../assets/images/creed_aventus.jfif'
import tomFordImg     from '../assets/images/tomford_leather2.jfif'
import armaniImg      from '../assets/images/acqua_gio.jfif'
import chanelImg      from '../assets/images/coco_chanel.jfif'
import versaceImg     from '../assets/images/versace_flame2.jfif'
import lvImg          from '../assets/images/lv_symphony.jfif'
import yslImg         from '../assets/images/ysl_nuit.jfif'
import givenchyImg    from '../assets/images/givenchy_gentleman.jfif'
import valentineImg   from '../assets/images/valentino_green.jfif'
import jpgImg         from '../assets/images/jpg_scandal2.jfif'
import mfkImg         from '../assets/images/baccarat.jfif'
import lattafaImg     from '../assets/images/khamrah.jfif'
import arabianOudImg  from '../assets/images/al_fareed.jfif'
import ghazalImg      from '../assets/images/ghazal_world.jfif'
import zahraImg       from '../assets/images/zahra.jfif'
import cliveImg       from '../assets/images/clive_christian.jfif'
import burberryImg    from '../assets/images/burberry_goddess.jfif'

const brands = [
  {
    id: 'dior',
    name: 'Dior',
    origin: 'Paris, France',
    originAr: 'باريس، فرنسا',
    since: '1946',
    tagline: 'The Art of Being Iconic',
    taglineAr: 'فن الأناقة الخالدة',
    desc: 'House of Dior has been synonymous with luxury, elegance, and innovation since its founding. Their fragrances are olfactory masterpieces.',
    descAr: 'بيت ديور — رمز الفخامة والأناقة والابتكار منذ تأسيسه. عطوره تحفة فنية استثنائية.',
    image: diorImg,
    count: 6,
    color: '#1a0a30',
    accent: '#8b5cf6',
    featured: 'Sauvage Elixir',
    featuredAr: 'سوفاج إليكسير',
  },
  {
    id: 'creed',
    name: 'Creed',
    origin: 'London, UK',
    originAr: 'لندن، المملكة المتحدة',
    since: '1760',
    tagline: 'From Father to Son Since 1760',
    taglineAr: 'من الأب إلى الابن منذ ١٧٦٠',
    desc: 'The most prestigious fragrance house in the world. Six generations of master perfumers crafting liquid luxury by hand.',
    descAr: 'أعرق بيوت العطور في العالم. ستة أجيال من أساتذة العطور يصنعون الفخامة السائلة باليد.',
    image: creedImg,
    count: 2,
    color: '#0a1a10',
    accent: '#22c55e',
    featured: 'Aventus',
    featuredAr: 'أفينتوس',
  },
  {
    id: 'tomford',
    name: 'Tom Ford',
    origin: 'New York, USA',
    originAr: 'نيويورك، الولايات المتحدة',
    since: '2005',
    tagline: 'Dark. Seductive. Provocative.',
    taglineAr: 'مثير. إغرائي. جريء.',
    desc: "Tom Ford's fragrance line redefines modern luxury with bold compositions that challenge conventions and captivate the senses.",
    descAr: 'خط عطور توم فورد يعيد تعريف الفخامة الحديثة بتركيبات جريئة تتحدى التقاليد وتأسر الحواس.',
    image: tomFordImg,
    count: 3,
    color: '#0d0d0a',
    accent: '#d97706',
    featured: 'Ombré Leather',
    featuredAr: 'أومبري ليذر',
  },
  {
    id: 'armani',
    name: 'Giorgio Armani',
    origin: 'Milan, Italy',
    originAr: 'ميلانو، إيطاليا',
    since: '1975',
    tagline: 'Elegance is Refusing',
    taglineAr: 'الأناقة في التفاصيل',
    desc: 'Giorgio Armani fragrances capture the essence of Italian sophistication — clean lines, timeless elegance, and undeniable presence.',
    descAr: 'تلتقط عطور جورجيو أرماني جوهر الرقي الإيطالي — خطوط نظيفة وأناقة خالدة وحضور لا ينكر.',
    image: armaniImg,
    count: 4,
    color: '#0a1520',
    accent: '#3b82f6',
    featured: 'Acqua Di Giò',
    featuredAr: 'أكوا دي جيو',
  },
  {
    id: 'chanel',
    name: 'Chanel',
    origin: 'Paris, France',
    originAr: 'باريس، فرنسا',
    since: '1910',
    tagline: 'The Essence of Freedom',
    taglineAr: 'جوهر الحرية',
    desc: 'Chanel fragrances are the embodiment of French femininity and grace — Mademoiselle Chanel revolutionized perfumery forever.',
    descAr: 'عطور شانيل تجسيد للأنوثة الفرنسية والرقي — الماركيز شانيل ثورة في عالم العطور إلى الأبد.',
    image: chanelImg,
    count: 3,
    color: '#1a1a1a',
    accent: '#e5e5e5',
    featured: 'Coco Mademoiselle',
    featuredAr: 'كوكو مادموازيل',
  },
  {
    id: 'lv',
    name: 'Louis Vuitton',
    origin: 'Paris, France',
    originAr: 'باريس، فرنسا',
    since: '1854',
    tagline: 'The Spirit of Travel',
    taglineAr: 'روح السفر والمغامرة',
    desc: "Louis Vuitton's Les Parfums collection explores the spirit of travel through rare ingredients sourced from the world's most exotic destinations.",
    descAr: 'مجموعة لو بارفيم من لويس فويتون تستكشف روح السفر من خلال مكونات نادرة من أكثر الوجهات غرابة.',
    image: lvImg,
    count: 3,
    color: '#18100a',
    accent: '#d97706',
    featured: 'Symphony',
    featuredAr: 'سيمفوني',
  },
  {
    id: 'versace',
    name: 'Versace',
    origin: 'Milan, Italy',
    originAr: 'ميلانو، إيطاليا',
    since: '1978',
    tagline: 'Born to Stand Out',
    taglineAr: 'وُلد ليتميز',
    desc: 'Versace fragrances are bold, sensual, and unapologetically dramatic — a tribute to Medusa and the art of excess.',
    descAr: 'عطور فيرساتشي جريئة ومثيرة وعاطفية بلا اعتذار — تحية للميدوسا وفن الإبداع.',
    image: versaceImg,
    count: 2,
    color: '#1a0000',
    accent: '#dc2626',
    featured: 'Eros Flame',
    featuredAr: 'إيروس فليم',
  },
  {
    id: 'givenchy',
    name: 'Givenchy',
    origin: 'Paris, France',
    originAr: 'باريس، فرنسا',
    since: '1952',
    tagline: 'Audace et Élégance',
    taglineAr: 'جرأة وأناقة',
    desc: 'Givenchy perfumes are an ode to the Parisian man — sophisticated, cultured, and irresistibly magnetic.',
    descAr: 'عطور جيفنشي قصيدة للرجل الباريسي — متطور ومثقف وجذاب لا يقاوم.',
    image: givenchyImg,
    count: 1,
    color: '#1a0c00',
    accent: '#f59e0b',
    featured: 'Gentleman Réserve',
    featuredAr: 'جنتلمان ريزيرف',
  },
  {
    id: 'mfk',
    name: 'Maison Francis Kurkdjian',
    origin: 'Paris, France',
    originAr: 'باريس، فرنسا',
    since: '2009',
    tagline: 'Collecting Emotions',
    taglineAr: 'جمع المشاعر',
    desc: "The world's most celebrated niche perfumer. Francis Kurkdjian elevates fragrance to pure art — Baccarat Rouge 540 is a cultural phenomenon.",
    descAr: 'أشهر عطّار مستقل في العالم. فرانسيس كركجيان يرفع العطر إلى مستوى الفن — باكارا روج ٥٤٠ ظاهرة ثقافية.',
    image: mfkImg,
    count: 1,
    color: '#1a0a0a',
    accent: '#dc2626',
    featured: 'Baccarat Rouge 540',
    featuredAr: 'باكارا روج ٥٤٠',
  },
  {
    id: 'arabian_oud',
    name: 'Arabian Oud',
    origin: 'Riyadh, KSA',
    originAr: 'الرياض، المملكة العربية السعودية',
    since: '1982',
    tagline: 'Where Arabia Meets Luxury',
    taglineAr: 'حيث تلتقي العروبة بالفخامة',
    desc: 'The crown jewel of Arabic perfumery. Arabian Oud blends centuries of tradition with modern sophistication in every bottle.',
    descAr: 'الجوهرة التاج في العطور العربية. العود العربي يمزج قرونًا من التراث مع الأناقة الحديثة في كل زجاجة.',
    image: arabianOudImg,
    count: 1,
    color: '#1a0f00',
    accent: '#d97706',
    featured: 'Al Fareed',
    featuredAr: 'الفريد',
  },
  {
    id: 'lattafa',
    name: 'Lattafa',
    origin: 'Dubai, UAE',
    originAr: 'دبي، الإمارات العربية المتحدة',
    since: '2016',
    tagline: 'Oriental Excellence',
    taglineAr: 'التميز الشرقي',
    desc: 'Lattafa has taken the world by storm with its extraordinary quality and accessible pricing — truly democratizing luxury Arabic perfumery.',
    descAr: 'اجتاحت لطافة العالم بجودتها الاستثنائية وأسعارها المتاحة — تجعل عطور العرب الفاخرة في متناول الجميع.',
    image: lattafaImg,
    count: 2,
    color: '#0a1a10',
    accent: '#10b981',
    featured: 'Khamrah Qahwa',
    featuredAr: 'خمرة قهوة',
  },
  {
    id: 'ghazal',
    name: 'Ghazal World',
    origin: 'Dubai, UAE',
    originAr: 'دبي، الإمارات العربية المتحدة',
    since: '2020',
    tagline: 'Gold in Every Drop',
    taglineAr: 'الذهب في كل قطرة',
    desc: 'A rising star in luxury Arabic perfumery. Ghazal World creates striking compositions wrapped in breathtaking gold-adorned bottles.',
    descAr: 'نجم صاعد في عالم العطور العربية الفاخرة. غزال وورلد يخلق تراكيب مذهلة في زجاجات مزينة بالذهب.',
    image: ghazalImg,
    count: 1,
    color: '#1a1200',
    accent: '#d97706',
    featured: 'Ghazal World EDP',
    featuredAr: 'غزال وورلد',
  },
]

// Stats cards per brand
const ITEMS_PER_PAGE = 4

export default function BrandsShowcase() {
  const { lang } = useLang()
  const isRtl = lang === 'ar'
  const [active, setActive] = useState(null)
  const [page, setPage] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const totalPages = Math.ceil(brands.length / ITEMS_PER_PAGE)
  const visible = brands.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE)

  const goNext = () => setPage(p => Math.min(p + 1, totalPages - 1))
  const goPrev = () => setPage(p => Math.max(p - 1, 0))

  return (
    <section ref={ref} className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060d14 0%, #0b1824 50%, #060d14 100%)' }}
    >
      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,69,0,0.3), transparent)' }} />

      {/* Bg grid lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,69,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,69,0,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="section-label mb-4">✦ {isRtl ? 'بيوت العطور' : 'Our Brand Houses'}</p>
            <h2 className={`text-white mb-3 ${isRtl ? 'font-ar font-black' : 'font-display'}`}
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', lineHeight: 1.08 }}>
              {isRtl ? 'أفخم ' : 'The World\'s '}<span className="orange-text">{isRtl ? 'البيوت العالمية' : 'Finest Houses'}</span>
            </h2>
            <p className="font-ar text-white/35 max-w-lg" style={{ fontSize: '0.92rem', lineHeight: 1.7 }}>
              {isRtl
                ? 'نحمل لك مجموعة مختارة بعناية من أرقى بيوت العطور في العالم — من باريس إلى دبي، من ١٧٦٠ حتى اليوم.'
                : 'A hand-curated selection of the world\'s most prestigious fragrance houses — from Paris to Dubai, from 1760 to today.'}
            </p>
          </div>

          {/* Pagination */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-ar text-white/25 text-sm tabular-nums">
              {page * ITEMS_PER_PAGE + 1}–{Math.min((page + 1) * ITEMS_PER_PAGE, brands.length)} {isRtl ? 'من' : 'of'} {brands.length}
            </span>
            {[goPrev, goNext].map((fn, i) => (
              <button key={i} onClick={fn}
                disabled={i === 0 ? page === 0 : page === totalPages - 1}
                className="w-10 h-10 flex items-center justify-center transition-all disabled:opacity-25"
                style={{ border: '1px solid rgba(255,69,0,0.3)', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={e => { if (!e.currentTarget.disabled) { e.currentTarget.style.background = '#ff4500'; e.currentTarget.style.color = '#fff' } }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
              >
                <FontAwesomeIcon icon={i === 0 ? (isRtl ? faArrowRight : faArrowLeft) : (isRtl ? faArrowLeft : faArrowRight)} style={{ fontSize: '0.82rem' }} />
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Brand cards grid ── */}
        <AnimatePresence mode="wait">
          <motion.div key={page}
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {visible.map((brand, i) => (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden cursor-pointer flex flex-col"
                style={{
                  background: `linear-gradient(160deg, ${brand.color} 0%, #060d14 100%)`,
                  border: '1px solid rgba(255,255,255,0.06)',
                  transition: 'transform 0.4s cubic-bezier(0.34,1.26,0.64,1), box-shadow 0.4s ease, border-color 0.3s',
                }}
                whileHover={{ y: -8 }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${brand.accent}50`
                  e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,0.6), 0 4px 16px ${brand.accent}20`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
                onClick={() => setActive(active === brand.id ? null : brand.id)}
              >
                {/* Accent line top */}
                <div className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                  style={{ background: brand.accent }} />

                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: 200 }}>
                  <img src={brand.image} alt={brand.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 transition-opacity duration-300"
                    style={{ background: `linear-gradient(to top, ${brand.color}f0 0%, ${brand.color}60 40%, transparent 100%)` }} />

                  {/* Since badge */}
                  <div className="absolute top-3 right-3">
                    <span className="font-ar text-white/60 font-semibold"
                      style={{ fontSize: '0.65rem', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', padding: '3px 8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      Est. {brand.since}
                    </span>
                  </div>

                  {/* Products count */}
                  <div className="absolute bottom-3 left-3">
                    <span className="font-ar font-bold text-white"
                      style={{ fontSize: '0.68rem', background: brand.accent, padding: '4px 10px' }}>
                      {brand.count} {isRtl ? 'عطر' : brand.count === 1 ? 'fragrance' : 'fragrances'}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col gap-3 flex-1">
                  {/* Name + origin */}
                  <div>
                    <h3 className="font-display font-bold text-white leading-tight" style={{ fontSize: '1.1rem' }}>
                      {brand.name}
                    </h3>
                    <p className="font-ar text-white/35 mt-0.5" style={{ fontSize: '0.7rem' }}>
                      {isRtl ? brand.originAr : brand.origin}
                    </p>
                  </div>

                  {/* Tagline */}
                  <p className="font-ar font-semibold" style={{ fontSize: '0.82rem', color: brand.accent, lineHeight: 1.4 }}>
                    "{isRtl ? brand.taglineAr : brand.tagline}"
                  </p>

                  {/* Featured product */}
                  <div className="flex items-center gap-2 mt-auto pt-3"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="w-1 h-5" style={{ background: brand.accent }} />
                    <div>
                      <p className="font-ar text-white/25 uppercase tracking-widest" style={{ fontSize: '0.58rem' }}>
                        {isRtl ? 'الأكثر طلباً' : 'Top Seller'}
                      </p>
                      <p className="font-ar font-semibold text-white" style={{ fontSize: '0.82rem' }}>
                        {isRtl ? brand.featuredAr : brand.featured}
                      </p>
                    </div>
                    <div className="ms-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <FontAwesomeIcon icon={faChevronRight}
                        style={{ fontSize: '0.7rem', color: brand.accent, transform: isRtl ? 'rotate(180deg)' : 'none' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Expandable desc — slides down when clicked */}
                <AnimatePresence>
                  {active === brand.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5"
                        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        <p className="font-ar text-white/45 leading-relaxed pt-4" style={{ fontSize: '0.82rem' }}>
                          {isRtl ? brand.descAr : brand.desc}
                        </p>
                        <Link to="/products">
                          <button
                            className="mt-4 font-ar font-bold flex items-center gap-2 text-sm transition-all px-4 py-2"
                            style={{ background: brand.accent, color: '#fff', fontSize: '0.78rem' }}
                            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                          >
                            {isRtl ? 'تصفح المجموعة' : 'Shop Collection'}
                            <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: '0.72rem', transform: isRtl ? 'rotate(180deg)' : 'none' }} />
                          </button>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── Page dots ── */}
        <div className="flex justify-center gap-2 mt-10">
          {[...Array(totalPages)].map((_, i) => (
            <button key={i} onClick={() => setPage(i)}
              className="transition-all duration-300"
              style={{ height: 3, width: i === page ? 28 : 10, background: i === page ? '#ff4500' : 'rgba(255,255,255,0.15)' }}
            />
          ))}
        </div>

        {/* ── Stats strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { n: '12+',  label: isRtl ? 'بيت عطور' : 'Brand Houses' },
            { n: '57+',  label: isRtl ? 'عطر متاح' : 'Fragrances' },
            { n: '8',    label: isRtl ? 'دول التأسيس' : 'Countries' },
            { n: '260+', label: isRtl ? 'سنة من الإبداع' : 'Years Combined' },
          ].map(({ n, label }) => (
            <div key={label} className="text-center py-6 px-4"
              style={{ background: 'rgba(255,69,0,0.04)', border: '1px solid rgba(255,69,0,0.12)' }}>
              <p className="font-display font-bold orange-text" style={{ fontSize: '2.2rem', lineHeight: 1 }}>{n}</p>
              <p className="font-ar text-white/35 mt-2" style={{ fontSize: '0.78rem' }}>{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,69,0,0.3), transparent)' }} />
    </section>
  )
}
