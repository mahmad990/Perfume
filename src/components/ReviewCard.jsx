import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons'

export default function ReviewCard({ name, role, comment, rating, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="group relative flex flex-col overflow-hidden"
      style={{ background: '#001621', border: '1px solid rgba(255,255,255,0.06)', transition: 'transform 0.4s, box-shadow 0.4s, border-color 0.35s' }}
      whileHover={{ y: -6 }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.5), 0 4px 16px rgba(255,65,3,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,65,3,0.25)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)' }}
    >
      {/* Orange top bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ background: '#ff4103' }} />

      {/* Quote watermark */}
      <div className="absolute top-4 right-4 opacity-[0.06]">
        <FontAwesomeIcon icon={faQuoteLeft} style={{ fontSize: '3rem', color: '#ff4103' }} />
      </div>

      <div className="p-7 flex flex-col flex-1">
        {/* Stars */}
        <div className="flex items-center gap-1 mb-5">
          {[...Array(5)].map((_, i) => (
            <FontAwesomeIcon key={i} icon={faStar} style={{ fontSize: '0.7rem', color: i < rating ? '#ff4103' : 'rgba(255,255,255,0.1)' }} />
          ))}
          <span className="font-ar" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', marginInlineStart: 6 }}>{rating}.0</span>
        </div>

        <p className="font-ar flex-1 mb-7" style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, fontStyle: 'italic' }}>
          "{comment}"
        </p>

        <div className="h-[2px] mb-5" style={{ background: 'rgba(255,65,3,0.25)', width: 50 }} />

        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 font-ar font-bold"
            style={{ background: 'linear-gradient(135deg, #ff4103, #cc3300)', color: '#fff', fontSize: '1.1rem', boxShadow: '0 4px 12px rgba(255,65,3,0.4)' }}
          >{name[0]}</div>
          <div>
            <p className="font-ar font-semibold" style={{ fontSize: '0.95rem', color: '#fff' }}>{name}</p>
            <p className="font-ar" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{role}</p>
          </div>
          <div className="ms-auto font-ar font-semibold" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#22c55e', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', padding: '3px 10px' }}>
            ✓ {role.includes('Verified') || role.includes('موثّق') ? (role.includes('Verified') ? 'Verified' : 'موثّق') : '✓'}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
