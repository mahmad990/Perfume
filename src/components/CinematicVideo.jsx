import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlay, faPause, faExpand, faVolumeHigh, faVolumeMute } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../context/LangContext'
import posterImg        from '../assets/images/sins_of_money.jfif'
import diorFahrenheitImg from '../assets/images/dior_fahrenheit.jfif'
import bellavitaImg      from '../assets/images/bellavita.jfif'
import jpgScandalImg     from '../assets/images/jpg_scandal2.jfif'
import alFareedImg       from '../assets/images/al_fareed.jfif'
import ghazalVideoImg    from '../assets/images/ghazal_world.jfif'
import givenchyVideoImg  from '../assets/images/givenchy_gentleman.jfif'

const slides = [
  { img: posterImg,        title: "The Scent of Power",   titleAr: "عطر القوة",          sub: "AURA Collection 2026",    bg: "rgba(0,0,0,0.4)" },
  { img: diorFahrenheitImg,title: "Born in Fire",         titleAr: "وُلد من النار",       sub: "Dior Fahrenheit",         bg: "rgba(30,0,0,0.5)" },
  { img: ghazalVideoImg,   title: "Golden Waves",         titleAr: "الموجات الذهبية",     sub: "Ghazal World",            bg: "rgba(20,10,0,0.45)" },
  { img: givenchyVideoImg, title: "Gentleman Reserve",    titleAr: "نار الجنتلمان",       sub: "Givenchy Gentleman",      bg: "rgba(25,8,0,0.5)" },
  { img: jpgScandalImg,    title: "Golden Royalty",       titleAr: "ملكية ذهبية",         sub: "JPG Scandal Absolu",      bg: "rgba(20,10,0,0.45)" },
  { img: alFareedImg,      title: "Arabian Heritage",     titleAr: "الإرث العربي",        sub: "Al Fareed - Arabian Oud", bg: "rgba(10,5,0,0.45)" },
]

export default function CinematicVideo() {
  const { lang } = useLang()
  const isRtl = lang === 'ar'
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [progress, setProgress] = useState(0)
  const [muted, setMuted] = useState(false)
  const intervalRef = useRef(null)
  const progressRef = useRef(null)

  const SLIDE_DURATION = 5000 // 5 seconds per slide

  const startPlay = () => {
    setPlaying(true)
    setCurrent(0)
    setProgress(0)
  }

  useEffect(() => {
    if (!playing) {
      clearInterval(intervalRef.current)
      clearInterval(progressRef.current)
      return
    }

    // Progress bar
    progressRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) return 0
        return p + (100 / (SLIDE_DURATION / 50))
      })
    }, 50)

    // Slide change
    intervalRef.current = setInterval(() => {
      setCurrent(c => {
        const next = (c + 1) % slides.length
        if (next === 0) { setPlaying(false); setProgress(0) }
        return next
      })
      setProgress(0)
    }, SLIDE_DURATION)

    return () => { clearInterval(intervalRef.current); clearInterval(progressRef.current) }
  }, [playing, current])

  const slide = slides[current]

  return (
    <div className="relative w-full overflow-hidden" style={{ height: 400, border: '1px solid rgba(255,65,3,0.15)' }}>
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: slide.bg }} />
          {/* Gradient */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,22,33,0.95) 0%, rgba(0,22,33,0.3) 50%, transparent 100%)' }} />
        </motion.div>
      </AnimatePresence>

      {/* Title overlay */}
      {playing && (
        <AnimatePresence mode="wait">
          <motion.div key={current + '-text'}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute bottom-16 left-0 right-0 px-8 z-10"
          >
            <p className="font-ar text-orange uppercase tracking-widest mb-1" style={{ fontSize: '0.65rem' }}>
              ✦ AURA Presents
            </p>
            <h3 className={`text-white mb-1 ${isRtl ? 'font-ar font-bold' : 'font-display font-semibold'}`}
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', lineHeight: 1.1, textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
            >
              {isRtl ? slide.titleAr : slide.title}
            </h3>
            <p className="font-ar text-white/50" style={{ fontSize: '0.85rem' }}>{slide.sub}</p>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Play button (when not playing) */}
      {!playing && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <motion.button
              onClick={startPlay}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center justify-center mb-5"
              style={{
                width: 80, height: 80, borderRadius: '50%',
                background: '#ff4103',
                boxShadow: '0 0 0 16px rgba(255,65,3,0.12), 0 0 0 32px rgba(255,65,3,0.06)',
              }}
            >
              {/* Pulse rings */}
              <motion.div
                animate={{ scale: [1, 1.6], opacity: [0.3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-orange"
              />
              <motion.div
                animate={{ scale: [1, 1.9], opacity: [0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="absolute inset-0 rounded-full bg-orange"
              />
              <FontAwesomeIcon icon={faPlay} className="text-white ms-1 relative z-10" style={{ fontSize: '1.5rem' }} />
            </motion.button>
            <p className={`text-white font-semibold mb-1 ${isRtl ? 'font-ar' : 'font-display'}`} style={{ fontSize: '1.3rem' }}>
              {isRtl ? 'تجربة AURA' : 'The AURA Experience'}
            </p>
            <p className="font-ar text-white/40 text-sm">{isRtl ? 'عرض مدته ٢٥ ثانية' : '25-second cinematic showcase'}</p>
          </motion.div>
        </div>
      )}

      {/* Controls bar */}
      {playing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-0 left-0 right-0 z-20 px-5 pb-3"
        >
          {/* Progress bar */}
          <div className="flex items-center gap-2 mb-2">
            {slides.map((_, i) => (
              <div key={i} className="flex-1 h-[2px] overflow-hidden" style={{ background: 'rgba(255,255,255,0.15)' }}>
                {i < current && <div className="h-full w-full bg-orange" />}
                {i === current && (
                  <motion.div className="h-full bg-orange" style={{ width: `${progress}%` }} />
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setPlaying(false)} className="text-white/60 hover:text-white transition-colors">
                <FontAwesomeIcon icon={faPause} style={{ fontSize: '0.85rem' }} />
              </button>
              <button onClick={() => setMuted(m => !m)} className="text-white/60 hover:text-white transition-colors">
                <FontAwesomeIcon icon={muted ? faVolumeMute : faVolumeHigh} style={{ fontSize: '0.85rem' }} />
              </button>
              <span className="font-ar text-white/40 text-xs">
                {current + 1}/{slides.length}
              </span>
            </div>
            <div className="flex gap-1">
              {slides.map((_, i) => (
                <button key={i} onClick={() => { setCurrent(i); setProgress(0) }}
                  className="w-1.5 h-1.5 rounded-full transition-all"
                  style={{ background: i === current ? '#ff4103' : 'rgba(255,255,255,0.2)', width: i === current ? 16 : 6 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
