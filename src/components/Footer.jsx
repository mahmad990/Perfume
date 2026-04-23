import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faFacebook, faTwitter, faTiktok, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faPhone, faLocationDot, faPaperPlane, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../context/LangContext'

export default function Footer() {
  const { lang, t } = useLang()
  const isRtl = lang === 'ar'
  const f = t.footer

  const socials = [
    { icon: faInstagram, href: '#' }, { icon: faFacebook, href: '#' },
    { icon: faTwitter, href: '#' }, { icon: faTiktok, href: '#' }, { icon: faWhatsapp, href: '#' },
  ]

  return (
    <footer style={{ background: '#001621' }}>
      {/* Newsletter */}
      <div style={{ background: '#002030', borderBottom: '1px solid rgba(255,65,3,0.15)' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-ar font-bold text-white" style={{ fontSize: '1.4rem', marginBottom: 4 }}>{f.newsletter}</p>
              <p className="font-ar" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em' }}>{f.newsletterSub}</p>
            </div>
            <div className="flex w-full md:w-auto max-w-sm">
              <input type="email" placeholder={isRtl ? 'بريدك الإلكتروني' : 'Your email address'}
                className="flex-1 luxury-input" style={{ borderBottom: '2px solid rgba(255,65,3,0.3)', background: 'rgba(255,255,255,0.04)', paddingInline: '16px', minWidth: 0 }}
              />
              <button className="btn-orange font-ar shrink-0" style={{ padding: '12px 20px', gap: 6 }}>
                <FontAwesomeIcon icon={faPaperPlane} style={{ fontSize: '0.8rem' }} />
                {f.join}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex flex-col leading-none mb-5">
              <span className="font-cinzel font-bold" style={{ fontSize: '1.7rem', letterSpacing: '0.22em', color: '#ff4103' }}>AURA</span>
              <span className="font-ar" style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.35em', textTransform: 'uppercase', marginTop: 2 }}>{f.tagline}</span>
            </Link>
            <p className="font-ar" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.3)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{f.desc}</p>
            <div className="flex gap-2.5 flex-wrap">
              {socials.map(({ icon, href }, i) => (
                <motion.a key={i} href={href} whileHover={{ y: -3 }}
                  className="w-9 h-9 flex items-center justify-center transition-all"
                  style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.25)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff4103'; e.currentTarget.style.color = '#ff4103' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.25)' }}
                >
                  <FontAwesomeIcon icon={icon} style={{ fontSize: '0.85rem' }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-ar font-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#ff4103', marginBottom: '1.5rem' }}>{f.shop}</h4>
            <ul className="space-y-3.5">
              {Object.values(f.links).map(item => (
                <li key={item}>
                  <Link to="/products" className="font-ar flex items-center gap-2 group transition-colors"
                    style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.3)' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#ff4103'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
                  >
                    <span className="h-px bg-orange w-0 group-hover:w-4 transition-all shrink-0" style={{ background: '#ff4103' }} />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-ar font-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#ff4103', marginBottom: '1.5rem' }}>{f.info}</h4>
            <ul className="space-y-3.5">
              {[isRtl ? 'من نحن' : 'About Us', isRtl ? 'الشحن والإرجاع' : 'Shipping & Returns', isRtl ? 'سياسة الخصوصية' : 'Privacy Policy', isRtl ? 'الشروط والأحكام' : 'Terms of Service', isRtl ? 'أسئلة شائعة' : 'FAQ'].map(item => (
                <li key={item}>
                  <a href="#" className="font-ar" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.3)' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#ff4103'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-ar font-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#ff4103', marginBottom: '1.5rem' }}>{f.contact}</h4>
            <ul className="space-y-4">
              {[
                [faLocationDot, isRtl ? '١٥ رو دو لا بيه، باريس' : '15 Rue de la Paix, Paris'],
                [faPhone, '+33 1 42 60 30 30'],
                [faEnvelope, 'hello@aurafragrance.com'],
              ].map(([icon, val]) => (
                <li key={val} className="flex items-start gap-3">
                  <div className="w-7 h-7 flex items-center justify-center shrink-0" style={{ border: '1px solid rgba(255,65,3,0.2)', color: '#ff4103' }}>
                    <FontAwesomeIcon icon={icon} style={{ fontSize: '0.75rem' }} />
                  </div>
                  <span className="font-ar" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.3)', lineHeight: 1.5 }}>{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-ar text-center" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.2)' }}>
            {f.copyright}{' '}
            <a href="https://portfolio-1-gules-alpha.vercel.app/" target="_blank" rel="noopener noreferrer"
              className="font-semibold group inline-flex items-center gap-1"
              style={{ color: '#ff4103' }}
              onMouseEnter={e => e.currentTarget.style.color = '#ff5a22'}
              onMouseLeave={e => e.currentTarget.style.color = '#ff4103'}
            >
              Mohamed Mustfa
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} style={{ fontSize: '0.65rem', opacity: 0.7 }} />
            </a>
          </p>
          <div className="flex items-center gap-2">
            {['Visa', 'MC', 'PayPal', 'Apple Pay'].map(p => (
              <span key={p} className="font-ar" style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.07)', padding: '3px 8px' }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
