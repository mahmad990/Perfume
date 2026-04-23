import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import HotDeals from '../components/HotDeals'
import BrandsCarousel from '../components/BrandsCarousel'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilter, faSortAmountDown, faSearch } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../context/LangContext'

// ── Men images ──────────────────────────────────────────────────
import sauvageImg    from '../assets/images/download__5_.jfif'
import creedImg      from '../assets/images/creed_aventus.jfif'
import diorHommeImg  from '../assets/images/dior_homme.jfif'
import tomFordImg    from '../assets/images/download__1_.jfif'
import azzaroImg     from '../assets/images/azzaro_wanted.jfif'
import cr7Img        from '../assets/images/cr7_shoot.jfif'
import bellavitaImg  from '../assets/images/bellavita.jfif'
import jpgImg        from '../assets/images/jpg_le_beau.jfif'
import ferrariImg    from '../assets/images/ferrari_black.jfif'
import diorParfumImg from '../assets/images/dior_homme_parfum.jfif'
import jpgScandal2   from '../assets/images/jpg_scandal2.jfif'
import jpgScandal3   from '../assets/images/jpg_scandal3.jfif'
import ckBeImg       from '../assets/images/ck_be.jfif'
import afnan9pmImg   from '../assets/images/afnan_9pm.jfif'
import khamrahImg    from '../assets/images/khamrah.jfif'
import vertigoImg    from '../assets/images/vertigo.jfif'
import fahrenheitImg from '../assets/images/dior_fahrenheit.jfif'
import alFareedImg   from '../assets/images/al_fareed.jfif'
import tomBlackImg   from '../assets/images/tom_ford_black.jfif'
import divinyImg     from '../assets/images/diviny.jfif'
import temptationImg from '../assets/images/temptation.jfif'
import agroImg       from '../assets/images/aghori.jfif'
import zaraAmberImg  from '../assets/images/zara_amber.jfif'
import mhDarkImg     from '../assets/images/mh_future_dark.jfif'
import tukanImg      from '../assets/images/tukan.jfif'
import versaceFlame2 from '../assets/images/versace_flame2.jfif'
import cliveImg      from '../assets/images/clive_christian.jfif'
import rayanImg      from '../assets/images/rayan_kown.jfif'
import dgImg         from '../assets/images/dg_intenso.jfif'
import ctomLeather2  from '../assets/images/tomford_leather2.jfif'
import controlImg    from '../assets/images/control.jfif'
import ckDarkImg     from '../assets/images/ck_dark.jfif'
import drImg         from '../assets/images/dr_parfum.jfif'
import cr7Legacy     from '../assets/images/cr7_legacy.jfif'
import acquaGioImg   from '../assets/images/acqua_gio.jfif'
import strongerImg   from '../assets/images/stronger_you.jfif'
import yslImg        from '../assets/images/ysl_nuit.jfif'
import givenchyImg   from '../assets/images/givenchy_gentleman.jfif'
import fritzlineImg  from '../assets/images/fritzline.jfif'
import acquaAbsoluImg from '../assets/images/acqua_absolu.jfif'
import jaguarImg     from '../assets/images/jaguar.jfif'
import cr7CrownImg   from '../assets/images/cr7_crown.jfif'
import cr7MarbleImg  from '../assets/images/cr7_marble.jfif'
import ghazalImg     from '../assets/images/ghazal_world.jfif'
import coucouImg     from '../assets/images/coucou_toi.jfif'
import lindaImg      from '../assets/images/linda_red.jfif'
import hypnoticImg   from '../assets/images/hypnotic_poison.jfif'
import zahraImg      from '../assets/images/zahra.jfif'
import baghazalImg   from '../assets/images/baghazal.jfif'

// ── Women images ─────────────────────────────────────────────────
import armaniSiImg   from '../assets/images/armani_si.jfif'
import lancomeImg    from '../assets/images/new_download__2_.jfif'
import roseImg       from '../assets/images/new_download__3_.jfif'
import blueImg       from '../assets/images/arabian_blue.jfif'
import lvSymphonyImg from '../assets/images/lv_symphony.jfif'
import versaceBright from '../assets/images/versace_bright.jfif'
import cocoImg       from '../assets/images/coco_chanel.jfif'
import lvImagineImg  from '../assets/images/lv_imagination.jfif'
import lavenderImg   from '../assets/images/lavender_mist.jfif'
import purpleImg     from '../assets/images/purple_luxury.jfif'
import valentGreenImg from '../assets/images/valentino_green.jfif'
import lvFleurImg    from '../assets/images/lv_fleur.jfif'
import burberryImg   from '../assets/images/burberry_goddess.jfif'
import mhPinkImg     from '../assets/images/mh_future_pink.jfif'
import aroma360Img   from '../assets/images/aroma360.jfif'
import lamourImg     from '../assets/images/lamour_monde.jfif'
import chanelHandImg from '../assets/images/chanel_hand.jfif'
import valentFireImg from '../assets/images/valentino_fire.jfif'
import lorenImg      from '../assets/images/lorensy.jfif'
import kirkeImg      from '../assets/images/kirke_terenzi.jfif'

const menProducts = [
  { image:sauvageImg,   name:'Sauvage Elixir',       nameAr:'سوفاج إليكسير',         brand:'Dior',               price:'$245', badge:'Bestseller', rating:4.9 },
  { image:creedImg,     name:'Aventus',               nameAr:'أفينتوس',                brand:'Creed',              price:'$299', originalPrice:'$385', rating:4.9 },
  { image:diorHommeImg, name:'Homme Intense',         nameAr:'أوم إنتنس',              brand:'Dior',               price:'$165', badge:'New', rating:4.8 },
  { image:tomFordImg,   name:'Ombré Leather',         nameAr:'أومبري ليذر',            brand:'Tom Ford',           price:'$219', originalPrice:'$295', rating:4.8 },
  { image:azzaroImg,    name:'The Most Wanted',       nameAr:'الأكثر طلباً',           brand:'Azzaro',             price:'$145', badge:'Hot', rating:4.7 },
  { image:cr7Img,       name:'CR7 Game On',           nameAr:'كريستيانو رونالدو',      brand:'CR7',                price:'$89',  badge:'Hot', rating:4.6 },
  { image:bellavitaImg, name:'CEO Man',               nameAr:'سيو مان',                brand:'Bellavita',          price:'$125', rating:4.7 },
  { image:jpgImg,       name:'Le Beau Le Parfum',     nameAr:'لو بو',                  brand:'Jean Paul Gaultier', price:'$185', badge:'New', rating:4.8 },
  { image:ferrariImg,   name:'Ferrari Black',         nameAr:'فيراري بلاك',            brand:'Ferrari',            price:'$99',  rating:4.5 },
  { image:diorParfumImg,name:'Homme Parfum',          nameAr:'أوم بارفيم',             brand:'Dior',               price:'$215', badge:'Iconic', rating:4.9 },
  { image:jpgScandal2,  name:'Scandal Absolu',        nameAr:'سكاندال أبسولو',         brand:'Jean Paul Gaultier', price:'$175', rating:4.8 },
  { image:jpgScandal3,  name:'Scandal Pour Homme',    nameAr:'سكاندال بور أوم',        brand:'Jean Paul Gaultier', price:'$145', rating:4.7 },
  { image:ckBeImg,      name:'CK Be',                 nameAr:'سي كي بي',               brand:'Calvin Klein',       price:'$75',  rating:4.4 },
  { image:afnan9pmImg,  name:'9PM',                   nameAr:'التاسعة مساءً',          brand:'Afnan',              price:'$65',  badge:'Hot', rating:4.7 },
  { image:khamrahImg,   name:'Khamrah Qahwa',         nameAr:'خمرة قهوة',              brand:'Lattafa',            price:'$89',  rating:4.8 },
  { image:vertigoImg,   name:'Vertigo EDP',           nameAr:'فيرتيجو',                brand:'Vertigo',            price:'$195', badge:'New', rating:4.7 },
  { image:fahrenheitImg,name:'Fahrenheit',            nameAr:'فارنهايت',               brand:'Dior',               price:'$145', badge:'Iconic', rating:4.8 },
  { image:alFareedImg,  name:'Al Fareed',             nameAr:'الفريد',                 brand:'Arabian Oud',        price:'$295', badge:'Exclusive', rating:4.9 },
  { image:tomBlackImg,  name:'Black Orchid',          nameAr:'الأوركيد الأسود',        brand:'Tom Ford',           price:'$265', rating:4.8 },
  { image:divinyImg,    name:'Noble Presence',        nameAr:'حضور نبيل',              brand:'Diviny',             price:'$155', rating:4.7 },
  { image:temptationImg,name:'Temptation EDP',        nameAr:'تيمبتيشن',               brand:'Temptation',         price:'$129', badge:'New', rating:4.7 },
  { image:agroImg,      name:'Aghori Extrait',        nameAr:'أغوري إكستريت',          brand:'Em5',                price:'$195', badge:'Exclusive', rating:4.8 },
  { image:zaraAmberImg, name:'Tender Amber Intense',  nameAr:'تندر أمبر إنتنس',        brand:'Zara',               price:'$45',  rating:4.5 },
  { image:mhDarkImg,    name:'MH Signature Noir',     nameAr:'إم إتش سيجنيتشر',        brand:'Future Frames',      price:'$165', badge:'New', rating:4.7 },
  { image:tukanImg,     name:'Vanilla Sky',           nameAr:'فانيلا سكاي',            brand:'Tukan',              price:'$115', rating:4.6 },
  { image:versaceFlame2,name:'Eros Flame',            nameAr:'إيروس فليم',             brand:'Versace',            price:'$125', rating:4.7 },
  { image:cliveImg,     name:'1872 Original',         nameAr:'كلايف كريستيان ١٨٧٢',    brand:'Clive Christian',    price:'$485', badge:'Exclusive', rating:4.9 },
  { image:rayanImg,     name:'Kown Unisex',           nameAr:'كون',                    brand:'Rayan Oud',          price:'$89',  rating:4.6 },
  { image:dgImg,        name:'Intenso Pour Homme',    nameAr:'إنتنسو بور أوم',         brand:'Dolce & Gabbana',    price:'$155', rating:4.7 },
  { image:ctomLeather2, name:'Ombré Leather Parfum',  nameAr:'أومبري ليذر بارفيم',     brand:'Tom Ford',           price:'$295', badge:'Exclusive', rating:4.9 },
  { image:controlImg,   name:'Control Extrait',       nameAr:'كونترول',                brand:'Niche Studio',       price:'$145', rating:4.6 },
  { image:ckDarkImg,    name:'CK Be Dark Edition',    nameAr:'سي كي بي داك',           brand:'Calvin Klein',       price:'$85',  rating:4.5 },
  { image:drImg,        name:'DR Signature',          nameAr:'دي آر سيجنيتشر',         brand:'Maison DR',          price:'$185', badge:'New', rating:4.6 },
  { image:cr7Legacy,    name:'CR7 Legacy',            nameAr:'كريستيانو رونالدو ليجاسي',brand:'CR7',                price:'$72',  originalPrice:'$110', rating:4.5 },
  { image:acquaGioImg,  name:'Acqua Di Giò Profondo', nameAr:'أكوا دي جيو برفوندو',    brand:'Giorgio Armani',     price:'$175', rating:4.8 },
  { image:strongerImg,  name:'Stronger With You',     nameAr:'ستروندر ويذ يو',         brand:'Emporio Armani',     price:'$135', rating:4.7 },
  { image:yslImg,       name:"La Nuit de L'Homme",   nameAr:'لا نوي دو لوم',          brand:'YSL',                price:'$155', rating:4.6 },
  { image:givenchyImg,  name:'Gentleman Réserve',    nameAr:'جنتلمان ريزيرف',       brand:'Givenchy',           price:'$189', badge:'New', rating:4.8 },
  { image:fritzlineImg,  name:'Fritzline EDP',        nameAr:'فريتزلين',              brand:'Fritzline',          price:'$135', rating:4.6 },
  { image:acquaAbsoluImg,name:'Acqua Di Giò Absolu',  nameAr:'أكوا دي جيو أبسولو',   brand:'Giorgio Armani',     price:'$195', badge:'Iconic', rating:4.9 },
  { image:jaguarImg,     name:'Jaguar for Men',       nameAr:'جاغوار للرجال',         brand:'Jaguar',             price:'$65',  rating:4.5 },
  { image:cr7CrownImg,   name:'CR7 Crown Edition',    nameAr:'كريستيانو كراون',        brand:'CR7',                price:'$95',  badge:'New', rating:4.7 },
  { image:cr7MarbleImg,  name:'CR7 Marble Limited',   nameAr:'كريستيانو ماربل',        brand:'CR7',                price:'$109', badge:'Exclusive', rating:4.7 },
  { image:ghazalImg,     name:'Ghazal World',         nameAr:'غزال وورلد',            brand:'Ghazal',             price:'$119', rating:4.8 },
]

const womenProducts = [
  { image:armaniSiImg,  name:'Sì Intense',            nameAr:'سي إنتنس',              brand:'Giorgio Armani',    price:'$149', originalPrice:'$175', badge:'Bestseller', rating:4.9 },
  { image:cocoImg,      name:'Coco Mademoiselle',     nameAr:'كوكو مادموازيل',        brand:'Chanel',            price:'$195', badge:'Iconic', rating:4.9 },
  { image:lancomeImg,   name:'Trésor Midnight Rose',  nameAr:'تريزور ميدنايت روز',    brand:'Lancôme',           price:'$145', badge:'Iconic', rating:4.8 },
  { image:roseImg,      name:'Rose Elixir',           nameAr:'روز إليكسير',           brand:'AURA Maison',       price:'$195', badge:'Exclusive', rating:5.0 },
  { image:blueImg,      name:'Arabian Blue',          nameAr:'الأزرق العربي',         brand:'Oriental Essence',  price:'$175', badge:'New', rating:4.8 },
  { image:lvSymphonyImg,name:'Symphony',              nameAr:'سيمفوني',               brand:'Louis Vuitton',     price:'$380', badge:'Exclusive', rating:5.0 },
  { image:versaceBright,name:'Bright Crystal',        nameAr:'كريستال مضيء',          brand:'Versace',           price:'$115', rating:4.7 },
  { image:lvImagineImg, name:'Imagination',           nameAr:'خيال',                  brand:'Louis Vuitton',     price:'$345', badge:'New', rating:4.8 },
  { image:lavenderImg,  name:'Lavender Mist',         nameAr:'ضباب اللافندر',         brand:'Maison des Fleurs', price:'$135', rating:4.6 },
  { image:purpleImg,    name:'Purple Velvet',         nameAr:'مخمل أرجواني',          brand:'AURA Maison',       price:'$220', badge:'Exclusive', rating:4.9 },
  { image:valentGreenImg, name:'Born In Roma Donna Green', nameAr:'بورن إن روما دونا جرين', brand:'Valentino', price:'$165', badge:'New', rating:4.8 },
  { image:lvFleurImg,   name:'Fleur du Désert',       nameAr:'فلور دو ديزير',         brand:'Louis Vuitton',     price:'$390', badge:'Exclusive', rating:4.9 },
  { image:burberryImg,  name:'Goddess EDP',           nameAr:'جودس',                  brand:'Burberry',          price:'$155', rating:4.8 },
  { image:mhPinkImg,    name:'MH Future Frames',      nameAr:'مستقبل فريمز',          brand:'Future Frames',     price:'$145', badge:'New', rating:4.7 },
  { image:aroma360Img,  name:'Aroma360 Red',          nameAr:'أروما ٣٦٠ أحمر',        brand:'Aroma360',          price:'$135', rating:4.7 },
  { image:lamourImg,    name:'Kyoto In Bloom',        nameAr:'كيوتو إن بلوم',         brand:"L'Amour du Monde",  price:'$175', badge:'New', rating:4.8 },
  { image:chanelHandImg,name:'Chance Eau Tendre',     nameAr:'شانس أو تاندر',         brand:'Chanel',            price:'$155', rating:4.7 },
  { image:valentFireImg,name:'Born In Roma Intense',  nameAr:'بورن إن روما إنتنس',    brand:'Valentino',         price:'$175', rating:4.7 },
  { image:lorenImg,     name:'Je Suis La Reine',      nameAr:'جو سوي لا رين',         brand:'Lorensy',           price:'$185', badge:'New', rating:4.8 },
  { image:kirkeImg,     name:'Kirkè',                 nameAr:'كيركي',                 brand:'Tiziana Terenzi',   price:'$310', badge:'Exclusive', rating:4.9 },
  { image:coucouImg,   name:'CouCou Toi',           nameAr:'كوكو توا',              brand:'Arona',             price:'$175', badge:'New', rating:4.9 },
  { image:lindaImg,    name:'Linda Rouge',          nameAr:'ليندا روج',             brand:'Linda',             price:'$145', badge:'New', rating:4.8 },
  { image:hypnoticImg, name:'Hypnotic Poison',      nameAr:'هيبنوتيك بواسون',       brand:'Dior',              price:'$135', badge:'Iconic', rating:4.8 },
  { image:zahraImg,    name:'Zahra Moroccan',       nameAr:'زهرة المغرب',           brand:'Zahra',             price:'$189', badge:'Exclusive', rating:4.9 },
  { image:baghazalImg, name:'Baghazal Essence',     nameAr:'باغازال',               brand:'Al Maghfar',        price:'$245', badge:'Exclusive', rating:4.9 },
]

function Skeleton() {
  return (
    <div className="product-card animate-pulse">
      <div className="h-72" style={{ background: 'rgba(255,255,255,0.03)' }} />
      <div className="p-5 space-y-3" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="h-2 rounded w-1/3" style={{ background: 'rgba(255,255,255,0.05)' }} />
        <div className="h-4 rounded w-3/4" style={{ background: 'rgba(255,255,255,0.05)' }} />
        <div className="h-8 rounded w-full" style={{ background: 'rgba(255,255,255,0.05)' }} />
      </div>
    </div>
  )
}

export default function Products() {
  const { lang } = useLang()
  const isRtl = lang === 'ar'
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('men')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQ, setSearchQ] = useState('')

  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t) }, [])

  const raw = activeTab === 'men' ? menProducts : womenProducts
  const filtered = raw.filter(p => {
    if (!searchQ) return true
    const q = searchQ.toLowerCase()
    return p.name.toLowerCase().includes(q) || p.nameAr.includes(q) || p.brand.toLowerCase().includes(q)
  })
  const sorted = [...filtered].sort((a, b) => {
    const pa = parseFloat(a.price.replace('$', ''))
    const pb = parseFloat(b.price.replace('$', ''))
    if (sortBy === 'low') return pa - pb
    if (sortBy === 'high') return pb - pa
    if (sortBy === 'rated') return b.rating - a.rating
    return 0
  })

  return (
    <main className="min-h-screen" style={{ background: '#060d14' }}>
      {/* Header */}
      <div className="relative py-20 overflow-hidden" style={{ background: 'linear-gradient(160deg, #0b1824 0%, #060d14 100%)', borderBottom: '1px solid rgba(255,69,0,0.15)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #ff4500, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        </div>
        <div className="max-w-7xl mx-auto px-5 lg:px-10 relative z-10">
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} className="section-label mb-4">
            ✦ {isRtl ? 'تصفح المجموعة' : 'Browse Collection'}
          </motion.p>
          <motion.h1 initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
            className={`text-white mb-3 ${isRtl ? 'font-ar font-bold' : 'font-display'}`}
            style={{ fontSize:'clamp(2.5rem, 5vw, 4rem)', lineHeight:1.1 }}
          >
            {isRtl ? 'كل ' : 'All '}<span className="orange-text">{isRtl ? 'العطور' : 'Fragrances'}</span>
          </motion.h1>
          <p className="font-ar text-white/30 text-sm">
            {isRtl ? `${(activeTab==='men'?menProducts:womenProducts).length} عطراً من أفخر البيوت العالمية` : `${(activeTab==='men'?menProducts:womenProducts).length} premium fragrances`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-10">
        {/* Filter + Search bar */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search input */}
          <div className="search-bar">
            <FontAwesomeIcon icon={faSearch} className="text-orange ms-5 shrink-0" />
            <input
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder={isRtl ? 'ابحث عن عطر أو ماركة...' : 'Search fragrance or brand...'}
              className="font-ar"
              style={{ padding: '14px 18px', fontSize: '0.95rem' }}
            />
            {searchQ && (
              <button onClick={() => setSearchQ('')} className="me-4 text-white/30 hover:text-white transition-colors text-sm">✕</button>
            )}
          </div>

          {/* Gender + sort */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4"
            style={{ background: '#0b1824', border: '1px solid rgba(255,69,0,0.12)' }}
          >
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faFilter} className="text-orange text-sm me-1" />
              {[['men', isRtl ? '♂ رجالي' : '♂ Men'], ['women', isRtl ? '♀ حريمي' : '♀ Women']].map(([key, label]) => (
                <button key={key} onClick={() => { setActiveTab(key); setSearchQ('') }}
                  className="font-ar font-bold px-6 py-2.5 text-sm transition-all duration-300"
                  style={{
                    background: activeTab===key ? '#ff4500' : 'transparent',
                    color: activeTab===key ? '#fff' : 'rgba(255,255,255,0.4)',
                    border: activeTab===key ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >{label}</button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faSortAmountDown} className="text-orange text-sm" />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="font-ar text-sm px-3 py-2 outline-none cursor-pointer"
                style={{ background: '#060d14', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <option value="featured">{isRtl ? 'مميز' : 'Featured'}</option>
                <option value="low">{isRtl ? 'السعر: الأقل أولاً' : 'Price: Low to High'}</option>
                <option value="high">{isRtl ? 'السعر: الأعلى أولاً' : 'Price: High to Low'}</option>
                <option value="rated">{isRtl ? 'الأعلى تقييماً' : 'Top Rated'}</option>
              </select>
              <span className="font-ar text-white/25 text-xs tabular-nums">
                {loading ? '...' : `${sorted.length} ${isRtl ? 'عطر' : 'items'}`}
              </span>
            </div>
          </div>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab}
            initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
            transition={{ duration:0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger"
          >
            {loading
              ? Array.from({ length:8 }).map((_,i) => <Skeleton key={i} />)
              : sorted.length > 0
                ? sorted.map((p,i) => <ProductCard key={p.name} {...p} index={i} />)
                : (
                  <div className="col-span-4 text-center py-20">
                    <div className="text-5xl mb-4">🔍</div>
                    <p className="font-ar text-white/30 text-xl">{isRtl ? 'لا توجد نتائج' : 'No results found'}</p>
                    <button onClick={() => setSearchQ('')} className="btn-ghost font-ar mt-5 text-sm">{isRtl ? 'مسح البحث' : 'Clear search'}</button>
                  </div>
                )
            }
          </motion.div>
        </AnimatePresence>
      </div>

      <BrandsCarousel />
      <HotDeals />
    </main>
  )
}
