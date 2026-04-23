import { createContext, useContext, useState } from 'react'

const LangContext = createContext()

export const translations = {
  en: {
    dir: 'ltr',
    nav: {
      home: 'Home', collection: 'Collection', deals: 'Available Deals',
      blog: 'Journal', contact: 'Contact', shopNow: 'Shop Now',
      men: "Men's", women: "Women's", bar: 'Free shipping on orders over $150 · Authentic guaranteed',
    },
    hero: {
      label: 'The Art of Scent',
      sub: 'Maison de Parfum · Paris',
      desc: 'Discover scents that transcend time. Crafted for those who define their own narrative.',
      cta1: 'Shop Collection', cta2: 'Available Deals',
      badge: 'Bestseller', from: 'Starting from',
      stock: 'In Stock · Free Shipping',
    },
    sections: {
      featured: 'Featured Collection', featuredLabel: 'Our Selection',
      menLabel: "Men's Fragrances", womenLabel: "Women's Fragrances",
      shopBy: 'Shop By', collection: 'Collection',
      dealsLabel: 'Available Deals', dealsTitle: 'Special Offers',
      dealsDesc: 'Limited-time savings on the world\'s most coveted fragrances.',
      dealsEnd: 'Deals End In',
      reviewsLabel: 'Testimonials', reviewsTitle: 'What Our Clients Say',
      blogLabel: 'The Journal', blogTitle: 'Fragrance Stories',
      allArticles: 'All Articles', viewAll: 'View All',
      viewAllDeals: 'View All Deals',
      men: 'Men', women: 'Women',
    },
    card: { add: 'Add to Bag', added: 'Added!', quickView: 'Quick View' },
    footer: {
      tagline: 'Luxury Fragrances',
      desc: 'Curating the world\'s most exquisite fragrances since 2009.',
      shop: 'Shop', info: 'Information', contact: 'Contact',
      newsletter: 'Stay in the Loop',
      newsletterSub: 'Exclusive drops · Expert tips · Early access',
      join: 'Join',
      copyright: '© 2026 All Rights Reserved | Designed & Built by',
      links: { men: "Men's Fragrances", women: "Women's Fragrances", unisex: 'Unisex', gifts: 'Gift Sets', arrivals: 'New Arrivals', deals: 'Available Deals' },
    },
    contact: {
      label: 'Get In Touch', title: 'Contact Us',
      name: 'Full Name', email: 'Email', subject: 'Subject', message: 'Message',
      send: 'Send Message', sending: 'Sending...', sent: 'Message Sent!',
      sentDesc: 'Our team will respond within 24 hours.',
      sendAnother: 'Send Another',
    },
    modal: {
      top: 'Top', heart: 'Heart', base: 'Base',
      size: 'Size', qty: 'Quantity',
      add: 'Add to Bag', added: 'Added to Bag!',
      shipping: 'Free Shipping', authentic: '100% Authentic', returns: 'Easy Returns',
      notes: 'Fragrance Notes', reviews: 'reviews',
    },
  },
  ar: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية', collection: 'المجموعة', deals: 'عروض متاحة',
      blog: 'المجلة', contact: 'تواصل معنا', shopNow: 'تسوق الآن',
      men: 'رجالي', women: 'حريمي', bar: 'شحن مجاني للطلبات فوق ١٥٠$ · ضمان الأصالة',
    },
    hero: {
      label: 'فن العطر',
      sub: 'ميزون دو بارفان · باريس',
      desc: 'اكتشف عطوراً تتخطى حدود الزمن. مصنوعة لمن يكتبون قصتهم بأنفسهم.',
      cta1: 'تسوق المجموعة', cta2: 'العروض المتاحة',
      badge: 'الأكثر مبيعاً', from: 'يبدأ من',
      stock: 'متوفر · شحن مجاني',
    },
    sections: {
      featured: 'المجموعة المميزة', featuredLabel: 'اختياراتنا',
      menLabel: 'عطور رجالي', womenLabel: 'عطور حريمي',
      shopBy: 'تسوق حسب', collection: 'المجموعة',
      dealsLabel: 'عروض متاحة', dealsTitle: 'عروض مميزة',
      dealsDesc: 'خصومات رهيبة على أفخر عطور العالم. قبل نفاد الكمية.',
      dealsEnd: 'العرض ينتهي خلال',
      reviewsLabel: 'آراء العملاء', reviewsTitle: 'ماذا يقول عملاؤنا',
      blogLabel: 'مجلتنا', blogTitle: 'حكايات العطر',
      allArticles: 'كل المقالات', viewAll: 'عرض الكل',
      viewAllDeals: 'كل العروض',
      men: 'رجالي', women: 'حريمي',
    },
    card: { add: 'أضف للحقيبة', added: 'تمت الإضافة!', quickView: 'عرض سريع' },
    footer: {
      tagline: 'عطور فاخرة',
      desc: 'نختار لك أرقى عطور العالم منذ ٢٠٠٩. حيث يلتقي الفن بالحواس.',
      shop: 'تسوق', info: 'معلومات', contact: 'تواصل معنا',
      newsletter: 'ابقَ على اطلاع',
      newsletterSub: 'وصولات جديدة · نصائح خبراء · وصول مبكر',
      join: 'اشترك',
      copyright: '© ٢٠٢٦ جميع الحقوق محفوظة | تصميم وتطوير',
      links: { men: 'عطور رجالي', women: 'عطور حريمي', unisex: 'للجنسين', gifts: 'طقم هدايا', arrivals: 'وصولات جديدة', deals: 'عروض متاحة' },
    },
    contact: {
      label: 'تواصل معنا', title: 'اتصل بنا',
      name: 'الاسم الكامل', email: 'البريد الإلكتروني', subject: 'الموضوع', message: 'الرسالة',
      send: 'إرسال الرسالة', sending: 'جاري الإرسال...', sent: 'تم إرسال رسالتك!',
      sentDesc: 'سيرد فريقنا خلال ٢٤ ساعة.',
      sendAnother: 'إرسال رسالة أخرى',
    },
    modal: {
      top: 'القمة', heart: 'القلب', base: 'القاعدة',
      size: 'الحجم', qty: 'الكمية',
      add: 'أضف للحقيبة', added: 'تمت الإضافة!',
      shipping: 'شحن مجاني', authentic: '١٠٠٪ أصيل', returns: 'إرجاع سهل',
      notes: 'مكونات العطر', reviews: 'تقييم',
    },
  },
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState('ar')
  const t = translations[lang]
  const toggle = () => setLang(l => l === 'ar' ? 'en' : 'ar')

  return (
    <LangContext.Provider value={{ lang, t, toggle }}>
      <div dir={t.dir} lang={lang}>
        {children}
      </div>
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
