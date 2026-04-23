import { useState } from 'react'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faPhone, faEnvelope, faClock, faCheckCircle } from '@fortawesome/free-solid-svg-icons'
import { faInstagram, faFacebook, faTwitter, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '../context/LangContext'

export default function Contact() {
  const { lang } = useLang()
  const isRtl = lang === 'ar'
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1500)
  }

  const info = [
    { icon: faLocationDot, label: isRtl ? 'موقعنا' : 'Visit Us', value: isRtl ? '١٥ رو دو لا بيه، باريس، فرنسا' : '15 Rue de la Paix, Paris, France 75002' },
    { icon: faPhone, label: isRtl ? 'اتصل بنا' : 'Call Us', value: '+33 1 42 60 30 30' },
    { icon: faEnvelope, label: isRtl ? 'راسلنا' : 'Email Us', value: 'hello@aurafragrance.com' },
    { icon: faClock, label: isRtl ? 'مواعيد العمل' : 'Hours', value: isRtl ? 'الإثنين – السبت: ١٠:٠٠ – ٢٠:٠٠' : 'Mon–Sat: 10:00–20:00' },
  ]

  return (
    <main className="min-h-screen bg-dark">
      {/* Header */}
      <div className="py-16" style={{ background: '#002030', borderBottom: '1px solid rgba(255,65,3,0.15)' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section-label mb-3">
            ✦ {isRtl ? 'تواصل معنا' : 'Get In Touch'}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className={`text-white ${isRtl ? 'font-ar font-bold' : 'font-display font-semibold'}`}
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}
          >
            {isRtl ? 'تواصل ' : 'Contact '}<span className="text-orange">{isRtl ? 'معنا' : 'Us'}</span>
          </motion.h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2">
            <p className="font-ar text-white/40 leading-relaxed mb-10 text-sm">
              {isRtl
                ? 'نحن هنا للإجابة عن استفساراتك والمساعدة في اختيار العطر المثالي. تواصل معنا عبر أي وسيلة مريحة لك.'
                : 'We\'re here to answer your questions and help you find the perfect fragrance. Reach out through any channel comfortable for you.'}
            </p>

            <div className="space-y-7 mb-12">
              {info.map(({ icon, label, value }, i) => (
                <motion.div key={label} initial={{ opacity: 0, x: isRtl ? 15 : -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-10 h-10 flex items-center justify-center shrink-0" style={{ border: '1px solid rgba(255,65,3,0.25)', color: '#ff4103' }}>
                    <FontAwesomeIcon icon={icon} style={{ fontSize: '0.85rem' }} />
                  </div>
                  <div>
                    <p className="font-ar font-semibold text-orange uppercase tracking-widest mb-1" style={{ fontSize: '0.62rem' }}>{label}</p>
                    <p className="font-ar text-white/45 text-sm leading-relaxed">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="h-px mb-8" style={{ background: 'rgba(255,255,255,0.05)' }} />
            <p className="font-ar text-white/25 uppercase tracking-widest mb-4" style={{ fontSize: '0.62rem' }}>{isRtl ? 'تابعنا' : 'Follow Us'}</p>
            <div className="flex gap-2.5">
              {[faInstagram, faFacebook, faTwitter, faWhatsapp].map((icon, i) => (
                <motion.a key={i} href="#" whileHover={{ y: -3 }}
                  className="w-10 h-10 flex items-center justify-center transition-all"
                  style={{ border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff4103'; e.currentTarget.style.color = '#ff4103' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.3)' }}
                >
                  <FontAwesomeIcon icon={icon} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="p-10" style={{ background: '#002030', border: '1px solid rgba(255,65,3,0.15)' }}
            >
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-10 gap-5"
                >
                  <div className="w-16 h-16 flex items-center justify-center" style={{ border: '1px solid rgba(34,197,94,0.3)', background: 'rgba(34,197,94,0.07)' }}>
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-400 text-3xl" />
                  </div>
                  <h3 className="font-ar font-bold text-white text-2xl">{isRtl ? 'تم إرسال رسالتك!' : 'Message Sent!'}</h3>
                  <p className="font-ar text-white/40 text-sm max-w-xs">{isRtl ? 'سيرد فريقنا خلال ٢٤ ساعة.' : 'Our team will respond within 24 hours.'}</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name:'', email:'', subject:'', message:'' }) }}
                    className="btn-orange font-ar mt-2">{isRtl ? 'إرسال رسالة أخرى' : 'Send Another'}</button>
                </motion.div>
              ) : (
                <>
                  <h2 className={`text-white mb-1 ${isRtl ? 'font-ar font-bold text-2xl' : 'font-display font-semibold text-3xl'}`}>
                    {isRtl ? 'أرسل رسالة' : 'Send a Message'}
                  </h2>
                  <p className="font-ar text-white/25 text-xs uppercase tracking-widest mb-8">{isRtl ? 'جميع الحقول مطلوبة' : 'All fields required'}</p>
                  <form onSubmit={handleSubmit} className="space-y-7">
                    <div className="grid sm:grid-cols-2 gap-7">
                      {[['name', isRtl ? 'الاسم الكامل' : 'Full Name', 'text'], ['email', isRtl ? 'البريد الإلكتروني' : 'Email Address', 'email']].map(([name, label, type]) => (
                        <div key={name}>
                          <label className="font-ar font-semibold text-orange block mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>{label}</label>
                          <input type={type} name={name} value={form[name]} onChange={handleChange} required
                            placeholder={label} className="luxury-input" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="font-ar font-semibold text-orange block mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                        {isRtl ? 'الموضوع' : 'Subject'}
                      </label>
                      <input type="text" name="subject" value={form.subject} onChange={handleChange} required
                        placeholder={isRtl ? 'كيف يمكننا مساعدتك؟' : 'How can we help?'} className="luxury-input" />
                    </div>
                    <div>
                      <label className="font-ar font-semibold text-orange block mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                        {isRtl ? 'الرسالة' : 'Message'}
                      </label>
                      <textarea name="message" value={form.message} onChange={handleChange} rows={5} required
                        placeholder={isRtl ? 'اكتب رسالتك هنا...' : 'Write your message here...'} className="luxury-textarea" />
                    </div>
                    <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
                      className="btn-orange font-ar disabled:opacity-60"
                    >
                      {loading ? (
                        <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>{isRtl ? 'جارٍ الإرسال...' : 'Sending...'}</>
                      ) : (isRtl ? 'إرسال الرسالة' : 'Send Message')}
                    </motion.button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}
