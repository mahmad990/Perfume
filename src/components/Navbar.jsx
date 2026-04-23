import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faTimes, faShoppingBag, faHeart, faLanguage, faUser, faChevronDown, faSearch } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../context/CartContext'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import UserProfile from './UserProfile'
import SearchBar from './SearchBar'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { count, setCartOpen, favorites, setFavOpen } = useCart()
  const { lang, t, toggle } = useLang()
  const { user, openLogin, openRegister } = useAuth()
  const location = useLocation()
  const isRtl = lang === 'ar'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => setMenuOpen(false), [location])

  const navLinks = [
    { label: isRtl ? 'الرئيسية' : 'Home', to: '/' },
    { label: isRtl ? 'المجموعة' : 'Collection', to: '/products' },
    { label: isRtl ? 'عروض متاحة' : 'Available Deals', to: '/products', hot: true },
    { label: isRtl ? 'المجلة' : 'Journal', to: '/blog' },
    { label: isRtl ? 'تواصل' : 'Contact', to: '/contact' },
  ]

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-orange text-center py-2">
        <p className="font-ar text-white text-xs tracking-wide">
          {isRtl ? '🎁 شحن مجاني للطلبات فوق ١٥٠$ · ضمان الأصالة ١٠٠٪' : '🎁 Free shipping on orders over $150 · 100% Authenticity guaranteed'}
        </p>
      </div>

      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark/96 backdrop-blur-xl' : 'bg-dark'}`}
        style={{ borderBottom: '1px solid rgba(255,65,3,0.15)', boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logo */}
            <Link to="/" className="flex flex-col leading-none shrink-0">
              <span className="font-cinzel font-bold" style={{ fontSize: '1.7rem', letterSpacing: '0.22em', color: '#ff4103', lineHeight: 1 }}>AURA</span>
              <span className="font-ar text-center" style={{ fontSize: '0.58rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.35em', marginTop: 2 }}>
                {isRtl ? 'عطور فاخرة' : 'Luxury Fragrances'}
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map(link => (
                <Link key={link.label} to={link.to}
                  className="relative font-ar font-medium transition-colors duration-300 group"
                  style={{ fontSize: '0.87rem', color: location.pathname === link.to ? '#ff4103' : 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={e => { if (location.pathname !== link.to) e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { if (location.pathname !== link.to) e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
                >
                  <span className="flex items-center gap-2">
                    {link.label}
                    {link.hot && (
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="font-ar font-bold bg-orange text-white px-1.5 py-0.5 text-[0.58rem]"
                      >
                        {isRtl ? 'جديد' : 'NEW'}
                      </motion.span>
                    )}
                  </span>
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ transform: location.pathname === link.to ? 'scaleX(1)' : undefined }}
                  />
                </Link>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-1.5">
              {/* Lang toggle */}
              <button onClick={toggle}
                className="hidden md:flex items-center gap-1.5 font-ar font-semibold px-3 py-1.5 text-sm transition-all"
                style={{ color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.1)' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#ff4103'; e.currentTarget.style.borderColor = '#ff4103' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
              >
                <FontAwesomeIcon icon={faLanguage} />
                <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
              </button>

              {/* User account */}
              {user ? (
                <button onClick={() => setProfileOpen(true)}
                  className="hidden md:flex items-center gap-2 px-3 py-1.5 transition-all"
                  style={{ border: '1px solid rgba(255,65,3,0.3)', color: '#ff4103' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,65,3,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                >
                  <div className="w-6 h-6 rounded-full flex items-center justify-center font-ar font-bold text-xs" style={{ background: '#ff4103', color: '#fff' }}>
                    {user.avatar}
                  </div>
                  <span className="font-ar font-semibold text-sm capitalize">{user.name.split(' ')[0]}</span>
                  <FontAwesomeIcon icon={faChevronDown} style={{ fontSize: '0.65rem' }} />
                </button>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <button onClick={openLogin} className="font-ar font-semibold text-sm px-3 py-1.5 text-white/50 hover:text-white transition-colors">
                    {isRtl ? 'دخول' : 'Sign In'}
                  </button>
                  <button onClick={openRegister} className="btn-orange font-ar text-sm" style={{ padding: '8px 18px' }}>
                    {isRtl ? 'تسجيل' : 'Register'}
                  </button>
                </div>
              )}

              {/* Search */}
              <button onClick={() => setSearchOpen(true)} className="relative w-10 h-10 flex items-center justify-center text-white/50 hover:text-orange transition-colors">
                <FontAwesomeIcon icon={faSearch} />
              </button>

              {/* Favorites */}
              <button onClick={() => user ? setFavOpen(true) : openLogin()} className="relative w-10 h-10 flex items-center justify-center text-white/50 hover:text-orange transition-colors" title={!user ? (lang === 'ar' ? 'سجّل دخولك أولاً' : 'Sign in to view favorites') : ''}>
                <FontAwesomeIcon icon={faHeart} />
                <AnimatePresence>
                  {favorites.length > 0 && (
                    <motion.span key={favorites.length} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center font-ar font-bold bg-orange text-white"
                      style={{ fontSize: '0.6rem' }}
                    >{favorites.length}</motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Cart */}
              <button onClick={() => user ? setCartOpen(true) : openLogin()} className="relative w-10 h-10 flex items-center justify-center text-white/50 hover:text-orange transition-colors" title={!user ? (lang === 'ar' ? 'سجّل دخولك أولاً' : 'Sign in to view cart') : ''}>
                <FontAwesomeIcon icon={faShoppingBag} />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center font-ar font-bold bg-orange text-white"
                      style={{ fontSize: '0.6rem' }}
                    >{count > 9 ? '9+' : count}</motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Mobile burger */}
              <button onClick={() => setMenuOpen(m => !m)} className="md:hidden w-10 h-10 flex items-center justify-center text-white/60 hover:text-orange transition-colors">
                <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} className="text-xl" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden" style={{ background: '#002030', borderTop: '1px solid rgba(255,65,3,0.12)' }}
            >
              <div className="px-6 py-5 flex flex-col gap-4">
                {navLinks.map((link, i) => (
                  <motion.div key={link.label} initial={{ opacity: 0, x: isRtl ? 10 : -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <Link to={link.to} className="font-ar font-semibold text-xl text-white block py-2"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: location.pathname === link.to ? '#ff4103' : '#fff' }}>
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="flex gap-3 pt-2">
                  <button onClick={toggle} className="btn-outline-orange font-ar text-sm px-4 py-2">
                    {lang === 'ar' ? 'English' : 'العربية'}
                  </button>
                  {!user && (
                    <>
                      <button onClick={openLogin} className="font-ar text-sm text-white/50 hover:text-white px-4 py-2 border border-white/10 transition-colors">{isRtl ? 'دخول' : 'Sign In'}</button>
                      <button onClick={openRegister} className="btn-orange font-ar text-sm px-4 py-2">{isRtl ? 'تسجيل' : 'Register'}</button>
                    </>
                  )}
                  {user && (
                    <button onClick={() => { setMenuOpen(false); setProfileOpen(true) }} className="btn-outline-orange font-ar text-sm px-4 py-2 flex items-center gap-2">
                      <FontAwesomeIcon icon={faUser} />
                      {user.name.split(' ')[0]}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <UserProfile isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
