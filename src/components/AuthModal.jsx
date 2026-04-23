import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes, faEnvelope, faLock, faUser, faEye, faEyeSlash, faCheck } from '@fortawesome/free-solid-svg-icons'
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'

export default function AuthModal() {
  const { authOpen, setAuthOpen, authMode, setAuthMode, login, register } = useAuth()
  const { lang } = useLang()
  const isRtl = lang === 'ar'

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isLogin = authMode === 'login'

  const handleChange = e => { setForm({ ...form, [e.target.name]: e.target.value }); setError('') }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!isLogin && form.password !== form.confirm) {
      setError(isRtl ? 'كلمات المرور غير متطابقة' : 'Passwords do not match')
      return
    }
    if (form.password.length < 6) {
      setError(isRtl ? 'كلمة المرور يجب أن تكون ٦ أحرف على الأقل' : 'Password must be at least 6 characters')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    if (isLogin) login(form.email, form.password)
    else register(form.name, form.email, form.password)
    setLoading(false)
    setForm({ name: '', email: '', password: '', confirm: '' })
  }

  const T = {
    login: isRtl ? 'تسجيل الدخول' : 'Sign In',
    register: isRtl ? 'إنشاء حساب' : 'Create Account',
    noAccount: isRtl ? 'ليس لديك حساب؟' : "Don't have an account?",
    hasAccount: isRtl ? 'لديك حساب بالفعل؟' : 'Already have an account?',
    nameLabel: isRtl ? 'الاسم الكامل' : 'Full Name',
    emailLabel: isRtl ? 'البريد الإلكتروني' : 'Email Address',
    passLabel: isRtl ? 'كلمة المرور' : 'Password',
    confirmLabel: isRtl ? 'تأكيد كلمة المرور' : 'Confirm Password',
    forgot: isRtl ? 'نسيت كلمة المرور؟' : 'Forgot password?',
    or: isRtl ? 'أو' : 'or',
    google: isRtl ? 'المتابعة مع جوجل' : 'Continue with Google',
    apple: isRtl ? 'المتابعة مع Apple' : 'Continue with Apple',
    agree: isRtl ? 'بإنشاء حساب، أنت توافق على شروطنا وسياسة الخصوصية.' : 'By creating an account, you agree to our Terms & Privacy Policy.',
  }

  return (
    <AnimatePresence>
      {authOpen && (
        <motion.div className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div className="absolute inset-0 cursor-pointer"
            style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
            onClick={() => setAuthOpen(false)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 40 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative w-full max-w-md overflow-hidden"
            style={{ background: '#001621', border: '1px solid rgba(255,65,3,0.25)', boxShadow: '0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,65,3,0.1)' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Orange top glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-orange" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-16 -translate-y-1/2 rounded-full blur-2xl pointer-events-none" style={{ background: 'rgba(255,65,3,0.15)' }} />

            {/* Close */}
            <button onClick={() => setAuthOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white/30 hover:text-white transition-colors z-10"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>

            <div className="p-8">
              {/* Logo */}
              <div className="text-center mb-7">
                <span className="font-cinzel font-bold text-orange" style={{ fontSize: '1.6rem', letterSpacing: '0.2em' }}>AURA</span>
                <p className="font-ar text-white/30 text-xs mt-1">{isRtl ? 'عطور فاخرة' : 'Luxury Fragrances'}</p>
              </div>

              {/* Tab switch */}
              <div className="flex mb-7 p-1" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                {[['login', T.login], ['register', T.register]].map(([mode, label]) => (
                  <button key={mode} onClick={() => { setAuthMode(mode); setError('') }}
                    className="flex-1 py-2.5 font-ar font-semibold text-sm transition-all duration-300"
                    style={{ background: authMode === mode ? '#ff4103' : 'transparent', color: authMode === mode ? '#fff' : 'rgba(255,255,255,0.4)' }}
                  >{label}</button>
                ))}
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <AnimatePresence>
                  {!isLogin && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="relative mb-4">
                        <FontAwesomeIcon icon={faUser} className="absolute text-white/20" style={{ top: '50%', transform: 'translateY(-50%)', [isRtl ? 'right' : 'left']: 14, fontSize: '0.85rem' }} />
                        <input type="text" name="name" value={form.name} onChange={handleChange} required={!isLogin}
                          placeholder={T.nameLabel}
                          className="w-full font-ar text-white outline-none transition-all"
                          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: `14px 14px 14px ${isRtl ? '14px' : '40px'}`, paddingRight: isRtl ? '40px' : '14px', fontSize: '0.9rem', color: '#fff' }}
                          onFocus={e => e.target.style.borderColor = '#ff4103'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Email */}
                <div className="relative">
                  <FontAwesomeIcon icon={faEnvelope} className="absolute text-white/20" style={{ top: '50%', transform: 'translateY(-50%)', [isRtl ? 'right' : 'left']: 14, fontSize: '0.85rem' }} />
                  <input type="email" name="email" value={form.email} onChange={handleChange} required
                    placeholder={T.emailLabel}
                    className="w-full font-ar text-white outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: `14px 14px 14px ${isRtl ? '14px' : '40px'}`, paddingRight: isRtl ? '40px' : '14px', fontSize: '0.9rem' }}
                    onFocus={e => e.target.style.borderColor = '#ff4103'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <FontAwesomeIcon icon={faLock} className="absolute text-white/20" style={{ top: '50%', transform: 'translateY(-50%)', [isRtl ? 'right' : 'left']: 14, fontSize: '0.85rem' }} />
                  <input type={showPass ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required
                    placeholder={T.passLabel}
                    className="w-full font-ar text-white outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: `14px 42px 14px ${isRtl ? '14px' : '40px'}`, paddingRight: isRtl ? '40px' : '42px', fontSize: '0.9rem' }}
                    onFocus={e => e.target.style.borderColor = '#ff4103'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                  <button type="button" onClick={() => setShowPass(s => !s)}
                    className="absolute text-white/25 hover:text-white/60 transition-colors"
                    style={{ top: '50%', transform: 'translateY(-50%)', [isRtl ? 'left' : 'right']: 14 }}
                  >
                    <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} style={{ fontSize: '0.85rem' }} />
                  </button>
                </div>

                {/* Confirm password */}
                <AnimatePresence>
                  {!isLogin && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="relative">
                        <FontAwesomeIcon icon={faLock} className="absolute text-white/20" style={{ top: '50%', transform: 'translateY(-50%)', [isRtl ? 'right' : 'left']: 14, fontSize: '0.85rem' }} />
                        <input type={showPass ? 'text' : 'password'} name="confirm" value={form.confirm} onChange={handleChange} required={!isLogin}
                          placeholder={T.confirmLabel}
                          className="w-full font-ar text-white outline-none transition-all"
                          style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${form.confirm && form.confirm !== form.password ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}`, padding: `14px 14px 14px ${isRtl ? '14px' : '40px'}`, paddingRight: isRtl ? '40px' : '14px', fontSize: '0.9rem' }}
                          onFocus={e => e.target.style.borderColor = '#ff4103'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                        />
                        {form.confirm && form.confirm === form.password && (
                          <FontAwesomeIcon icon={faCheck} className="absolute text-green-400" style={{ top: '50%', transform: 'translateY(-50%)', [isRtl ? 'left' : 'right']: 14, fontSize: '0.85rem' }} />
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Forgot password */}
                {isLogin && (
                  <div className={`flex ${isRtl ? 'justify-start' : 'justify-end'}`}>
                    <button type="button" className="font-ar text-orange/70 hover:text-orange transition-colors" style={{ fontSize: '0.78rem' }}>
                      {T.forgot}
                    </button>
                  </div>
                )}

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="font-ar text-red-400 text-center py-2 px-4"
                      style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', fontSize: '0.82rem' }}
                    >{error}</motion.p>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <motion.button type="submit" whileTap={{ scale: 0.97 }} disabled={loading}
                  className="w-full btn-orange font-ar disabled:opacity-60 relative overflow-hidden"
                  style={{ fontSize: '0.95rem', padding: '15px' }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                      {isRtl ? 'جارٍ المعالجة...' : 'Processing...'}
                    </span>
                  ) : isLogin ? T.login : T.register}
                </motion.button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-5">
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
                <span className="font-ar text-white/25 text-xs">{T.or}</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
              </div>

              {/* Social buttons */}
              <div className="grid grid-cols-2 gap-3">
                {[[faGoogle, T.google, 'rgba(255,255,255,0.05)'], [faApple, T.apple, 'rgba(255,255,255,0.05)']].map(([icon, label, bg]) => (
                  <button key={label}
                    className="flex items-center justify-center gap-2 font-ar font-medium py-3 transition-all hover:border-white/20"
                    style={{ background: bg, border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.65)', fontSize: '0.78rem' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,65,3,0.3)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                  >
                    <FontAwesomeIcon icon={icon} style={{ fontSize: '0.9rem' }} />
                    {label}
                  </button>
                ))}
              </div>

              {/* Switch mode */}
              <p className="font-ar text-center mt-5 text-white/30" style={{ fontSize: '0.82rem' }}>
                {isLogin ? T.noAccount : T.hasAccount}{' '}
                <button onClick={() => { setAuthMode(isLogin ? 'register' : 'login'); setError('') }}
                  className="font-semibold text-orange hover:text-orange-h transition-colors"
                >
                  {isLogin ? T.register : T.login}
                </button>
              </p>

              {!isLogin && (
                <p className="font-ar text-center text-white/20 mt-3" style={{ fontSize: '0.72rem', lineHeight: 1.5 }}>{T.agree}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
