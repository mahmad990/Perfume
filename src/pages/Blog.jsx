import { useState } from 'react'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../context/LangContext'

import blogImg1 from '../assets/images/blog_img1.jfif'
import blogImg2 from '../assets/images/blog_img2.jfif'
import blogImg3 from '../assets/images/valentino_fire.jfif'
import blogImg4 from '../assets/images/blog_img4.jfif'
import blogImg5 from '../assets/images/lorensy.jfif'
import blogImg6 from '../assets/images/sins_money.jfif'
import diorFahrenheit from '../assets/images/dior_fahrenheit.jfif'
import khamrahImg from '../assets/images/khamrah.jfif'
import afnan9pm from '../assets/images/afnan_9pm.jfif'
import CinematicVideo from '../components/CinematicVideo'

const postsEn = [
  { image: blogImg2, title: "The Definitive Guide to Men's Fragrance in 2026", excerpt: "From oriental revival to sustainable niche houses — our editors break down the entire fragrance landscape.", date: 'Apr 5, 2026', readTime: '12 min', category: 'Cover Story', featured: true },
  { image: blogImg1, title: '16 New Fragrances Women Actually Love', excerpt: 'The most magnetic scents cross gender lines to become irresistible to everyone around you.', date: 'Mar 28, 2026', readTime: '7 min', category: 'Trending' },
  { image: diorFahrenheit, title: 'Dior Fahrenheit: A Timeless Legend', excerpt: 'Why this iconic Dior fragrance has been captivating men for over three decades and continues to do so.', date: 'Mar 15, 2026', readTime: '6 min', category: 'Icons' },
  { image: khamrahImg, title: 'Khamrah Qahwa: Oriental Perfection', excerpt: 'Lattafa\'s masterpiece — a crystal-clear tribute to Arabic coffee culture and amber warmth.', date: 'Feb 28, 2026', readTime: '5 min', category: 'Arabic' },
  { image: afnan9pm, title: 'Afnan 9PM: The Night Fragrance', excerpt: 'Bold, seductive and lasting — why 9PM has become the go-to evening fragrance for connoisseurs.', date: 'Feb 15, 2026', readTime: '4 min', category: 'Evening' },
  { image: blogImg3, title: 'AI in Perfumery: The Future', excerpt: 'How artificial intelligence is reshaping the art of fragrance composition, from molecule to bottle.', date: 'Feb 5, 2026', readTime: '8 min', category: 'Innovation' },
  { image: blogImg4, title: 'Designer vs. Niche: Is $500 Worth It?', excerpt: 'We test premium niche fragrances against designer counterparts to answer the question every collector asks.', date: 'Jan 25, 2026', readTime: '9 min', category: 'Analysis' },
  { image: blogImg5, title: 'The Art of Fragrance Photography', excerpt: 'Behind the lens with the world\'s top fragrance photographers — how they bottle emotion in a frame.', date: 'Jan 15, 2026', readTime: '5 min', category: 'Art' },
]

const postsAr = [
  { image: blogImg2, title: "الدليل الشامل لعطور الرجال في ٢٠٢٦", excerpt: "من انبعاث عطور الشرق الكلاسيكية إلى صعود البيوت المستدامة — خبراؤنا يرصدون المشهد العطري بالكامل.", date: '٥ أبريل ٢٠٢٦', readTime: '١٢ دقيقة', category: 'غلاف العدد', featured: true },
  { image: blogImg1, title: '١٦ عطراً جديداً تعشقه النساء', excerpt: 'أكثر العطور المغناطيسية تتخطى حدود الجنسين لتصبح لا تقاوم لكل من حولك.', date: '٢٨ مارس ٢٠٢٦', readTime: '٧ دقائق', category: 'رائج' },
  { image: diorFahrenheit, title: 'ديور فارنهايت: أسطورة خالدة', excerpt: 'لماذا يواصل هذا العطر الأيقوني من ديور إسحار الرجال منذ أكثر من ثلاثة عقود.', date: '١٥ مارس ٢٠٢٦', readTime: '٦ دقائق', category: 'أيقونات' },
  { image: khamrahImg, title: 'خمرة قهوة: كمال شرقي', excerpt: 'تحفة لطافة — احتفاء شفاف بثقافة القهوة العربية ودفء العنبر.', date: '٢٨ فبراير ٢٠٢٦', readTime: '٥ دقائق', category: 'عربي' },
  { image: afnan9pm, title: 'أفنان ٩ بي إم: عطر الليل', excerpt: 'جريء، مثير ودائم — لماذا أصبح 9PM الخيار الأول لعطر المساء لدى العارفين.', date: '١٥ فبراير ٢٠٢٦', readTime: '٤ دقائق', category: 'مسائي' },
  { image: blogImg3, title: 'الذكاء الاصطناعي في صناعة العطور', excerpt: 'كيف يعيد الذكاء الاصطناعي تشكيل فن تركيب العطور من الجزيء إلى الزجاجة.', date: '٥ فبراير ٢٠٢٦', readTime: '٨ دقائق', category: 'ابتكار' },
  { image: blogImg4, title: 'مصمم أم مستقل: هل تستحق ٥٠٠$؟', excerpt: 'نختبر عطور المستقلين الفاخرة في مواجهة عطور المصممين للإجابة عن السؤال الأكثر شيوعاً.', date: '٢٥ يناير ٢٠٢٦', readTime: '٩ دقائق', category: 'تحليل' },
  { image: blogImg5, title: 'فن تصوير العطور', excerpt: 'خلف العدسة مع أفضل مصوري العطور في العالم — كيف يحبسون المشاعر في إطار.', date: '١٥ يناير ٢٠٢٦', readTime: '٥ دقائق', category: 'فن' },
]

const cats = { en: ['All', 'Cover Story', 'Trending', 'Icons', 'Arabic', 'Evening', 'Innovation', 'Analysis', 'Art'],
               ar: ['الكل', 'غلاف العدد', 'رائج', 'أيقونات', 'عربي', 'مسائي', 'ابتكار', 'تحليل', 'فن'] }

export default function Blog() {
  const { lang } = useLang()
  const isRtl = lang === 'ar'
  const posts = isRtl ? postsAr : postsEn
  const [activeCat, setActiveCat] = useState(isRtl ? 'الكل' : 'All')
  const featured = posts[0]
  const rest = posts.slice(1).filter(p => activeCat === (isRtl ? 'الكل' : 'All') || p.category === activeCat)

  return (
    <main className="min-h-screen bg-dark">
      {/* Header */}
      <div className="py-16" style={{ background: '#002030', borderBottom: '1px solid rgba(255,65,3,0.15)' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section-label mb-3">
            ✦ {isRtl ? 'المجلة' : 'The Journal'}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className={`text-white leading-tight ${isRtl ? 'font-ar font-bold' : 'font-display font-semibold'}`}
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            {isRtl ? 'حكايات ' : 'Fragrance '}<span className="text-orange">{isRtl ? 'العطر' : 'Stories'}</span>
          </motion.h1>
        </div>
      </div>

      {/* VIDEO SECTION */}
      <div className="py-16" style={{ background: '#002030' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <CinematicVideo />
            <div>
              <p className="section-label mb-4">✦ {isRtl ? 'عرض حصري' : 'Exclusive Showcase'}</p>
              <h2 className={`text-white mb-4 ${isRtl ? 'font-ar font-bold' : 'font-display font-semibold'}`} style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', lineHeight: 1.15 }}>
                {isRtl ? 'تجربة العطر بصرياً' : 'The Visual Scent Experience'}
              </h2>
              <p className="font-ar text-white/45 leading-relaxed mb-6" style={{ fontSize: '0.95rem' }}>
                {isRtl ? 'انغمس في عالم عطورنا الفاخرة من خلال عرض سينمائي خاص. كل قطرة تحكي قصة، كل زجاجة تحمل روحاً.' : 'Immerse yourself in our luxury fragrances through an exclusive cinematic showcase. Every drop tells a story, every bottle carries a soul.'}
              </p>
              <div className="flex flex-wrap gap-8 mb-7">
                {[['200+', isRtl ? 'عطر' : 'Fragrances'], ['15', isRtl ? 'سنة' : 'Years'], ['80', isRtl ? 'دولة' : 'Countries']].map(([n, l]) => (
                  <div key={l}>
                    <p className="font-display font-bold text-orange" style={{ fontSize: '2rem', lineHeight: 1 }}>{n}</p>
                    <p className="font-ar text-white/35 mt-1.5" style={{ fontSize: '0.75rem' }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured post */}
      <div className="py-14" style={{ background: '#001621' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <p className="section-label mb-8">✦ {isRtl ? 'المقال المميز' : 'Featured Article'}</p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="grid lg:grid-cols-2 overflow-hidden group cursor-pointer"
            style={{ border: '1px solid rgba(255,65,3,0.15)' }}
          >
            <div className="relative overflow-hidden h-72 lg:h-auto">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,22,33,0.7) 0%, transparent 60%)' }} />
              <div className={`absolute top-5 ${isRtl ? 'right-5' : 'left-5'}`}>
                <span className="font-ar font-bold text-white bg-orange px-3 py-1.5" style={{ fontSize: '0.7rem' }}>{featured.category}</span>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center" style={{ background: '#002030' }}>
              <div className="flex items-center gap-3 mb-5">
                <span className="font-ar text-white/30 text-xs">{featured.date}</span>
                <span className="w-1 h-1 rounded-full bg-orange/50" />
                <span className="font-ar text-white/30 text-xs flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faClock} className="text-orange" style={{ fontSize: '0.6rem' }} />
                  {featured.readTime}
                </span>
              </div>
              <h2 className={`text-white leading-snug mb-4 group-hover:text-orange transition-colors ${isRtl ? 'font-ar font-bold' : 'font-display font-semibold'}`}
                style={{ fontSize: isRtl ? '1.7rem' : '1.9rem' }}>{featured.title}</h2>
              <p className="font-ar text-white/40 leading-relaxed mb-7" style={{ fontSize: '0.9rem' }}>{featured.excerpt}</p>
              <div className="flex items-center gap-2 font-ar font-semibold text-orange" style={{ fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                {isRtl ? 'اقرأ المزيد' : 'Read More'}
                <FontAwesomeIcon icon={faArrowRight} className={`transition-transform duration-300 group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`} style={{ fontSize: '0.75rem' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 mb-8">
        <div className="flex flex-wrap gap-2">
          {(isRtl ? cats.ar : cats.en).map(cat => (
            <button key={cat} onClick={() => setActiveCat(cat)}
              className="font-ar font-semibold px-4 py-2 transition-all text-sm"
              style={{
                background: activeCat === cat ? '#ff4103' : 'rgba(255,255,255,0.04)',
                color: activeCat === cat ? '#fff' : 'rgba(255,255,255,0.4)',
                border: activeCat === cat ? '1px solid #ff4103' : '1px solid rgba(255,255,255,0.08)',
              }}
            >{cat}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <motion.article key={post.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group cursor-pointer flex flex-col overflow-hidden"
              style={{ background: '#002030', border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.4s, box-shadow 0.4s, border-color 0.35s' }}
              whileHover={{ y: -6 }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.5), 0 4px 16px rgba(255,65,3,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,65,3,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)' }}
            >
              <div className="relative overflow-hidden h-52 shrink-0">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,22,33,0.8) 0%, transparent 60%)' }} />
                <div className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'}`}>
                  <span className="font-ar font-bold text-white bg-orange px-2.5 py-1" style={{ fontSize: '0.65rem' }}>{post.category}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-ar text-white/25 text-xs">{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-orange/40" />
                  <span className="font-ar text-white/25 text-xs flex items-center gap-1">
                    <FontAwesomeIcon icon={faClock} className="text-orange" style={{ fontSize: '0.55rem' }} />
                    {post.readTime}
                  </span>
                </div>
                <h3 className={`text-white leading-snug mb-3 flex-1 group-hover:text-orange transition-colors ${isRtl ? 'font-ar font-bold' : 'font-display font-semibold'}`}
                  style={{ fontSize: isRtl ? '1.1rem' : '1.15rem' }}>{post.title}</h3>
                <p className="font-ar text-white/35 leading-relaxed mb-5" style={{ fontSize: '0.84rem' }}>{post.excerpt}</p>
                <div className="flex items-center gap-2 font-ar font-semibold text-orange pt-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
                >
                  {isRtl ? 'اقرأ المزيد' : 'Read More'}
                  <FontAwesomeIcon icon={faArrowRight} className={`transition-transform duration-300 group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`} style={{ fontSize: '0.7rem' }} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  )
}
