import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext'

const brands = [
  { en: 'Dior', ar: 'ديور' }, { en: 'Creed', ar: 'كريد' }, { en: 'Tom Ford', ar: 'توم فورد' },
  { en: 'Armani', ar: 'أرماني' }, { en: 'Chanel', ar: 'شانيل' }, { en: 'Versace', ar: 'فيرساتشي' },
  { en: 'Arabian Oud', ar: 'العود العربي' }, { en: 'MFK', ar: 'فرانسيس كركجيان' },
  { en: 'Valentino', ar: 'فالنتينو' }, { en: 'CR7', ar: 'كريستيانو' },
  { en: 'Lamborghini', ar: 'لامبورغيني' }, { en: 'Ferrari', ar: 'فيراري' },
]
const loop = [...brands, ...brands]

export default function BrandsCarousel() {
  const { lang } = useLang()
  return (
    <section className="py-12 overflow-hidden relative" style={{ background: '#002030', borderTop: '1px solid rgba(255,65,3,0.15)', borderBottom: '1px solid rgba(255,65,3,0.15)' }}>
      <div className="relative overflow-hidden">
        <motion.div
          animate={{ x: lang === 'ar' ? ['0%', '50%'] : ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex gap-0 whitespace-nowrap"
        >
          {loop.map((b, i) => (
            <div key={i} className="inline-flex flex-col items-center justify-center min-w-[150px] px-8 group cursor-pointer" style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              <span className="font-ar font-medium transition-colors duration-300" style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.25)' }}
                onMouseEnter={e => e.currentTarget.style.color = '#ff4103'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
              >
                {lang === 'ar' ? b.ar : b.en}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
