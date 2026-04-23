import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { useEffect, useState } from 'react'

// Global toast trigger - exported so other components can use it
let _showToast = null
export const triggerAuthToast = () => _showToast?.()

export default function AuthToast() {
  const [visible, setVisible] = useState(false)
  const { openLogin, openRegister } = useAuth()
  const { lang } = useLang()
  const isRtl = lang === 'ar'

  useEffect(() => {
    _showToast = () => {
      setVisible(true)
      setTimeout(() => setVisible(false), 4000)
    }
    return () => { _showToast = null }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          className="fixed bottom-6 left-1/2 z-[500] flex items-center gap-4 px-5 py-4"
          style={{
            transform: 'translateX(-50%)',
            background: '#0b1824',
            border: '1px solid rgba(255,69,0,0.35)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7), 0 4px 16px rgba(255,69,0,0.2)',
            minWidth: 320,
            maxWidth: 440,
          }}
        >
          {/* Lock icon */}
          <div className="w-10 h-10 flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.25)' }}>
            <FontAwesomeIcon icon={faLock} style={{ color: '#ff4500', fontSize: '0.9rem' }} />
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="font-ar font-bold text-white" style={{ fontSize: '0.92rem' }}>
              {isRtl ? 'يجب تسجيل الدخول أولاً' : 'Sign in required'}
            </p>
            <p className="font-ar text-white/40" style={{ fontSize: '0.78rem' }}>
              {isRtl ? 'أنشئ حساباً مجاناً للمتابعة' : 'Create a free account to continue'}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => { openLogin(); setVisible(false) }}
              className="font-ar font-semibold px-3 py-1.5 text-white/60 hover:text-white transition-colors border border-white/10 hover:border-white/20"
              style={{ fontSize: '0.78rem' }}
            >
              {isRtl ? 'دخول' : 'Sign In'}
            </button>
            <button
              onClick={() => { openRegister(); setVisible(false) }}
              className="font-ar font-bold px-3 py-1.5 text-white transition-all flex items-center gap-1.5"
              style={{ background: '#ff4500', fontSize: '0.78rem' }}
              onMouseEnter={e => e.currentTarget.style.background = '#ff6a30'}
              onMouseLeave={e => e.currentTarget.style.background = '#ff4500'}
            >
              {isRtl ? 'تسجيل' : 'Register'}
              <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: '0.7rem', transform: isRtl ? 'rotate(180deg)' : 'none' }} />
            </button>
          </div>

          {/* Progress bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px]"
            style={{ background: '#ff4500' }}
            initial={{ width: '100%' }}
            animate={{ width: '0%' }}
            transition={{ duration: 4, ease: 'linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
