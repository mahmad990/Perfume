import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes, faUser, faShoppingBag, faHeart, faStar, faSignOutAlt, faMapMarkerAlt, faEdit, faCrown } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useLang } from '../context/LangContext'

export default function UserProfile({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const { favorites, cart } = useCart()
  const { lang } = useLang()
  const isRtl = lang === 'ar'
  const [activeTab, setActiveTab] = useState('overview')

  if (!user) return null

  const statusColor = { delivered: '#22c55e', shipped: '#f59e0b', pending: '#ff4103' }
  const statusLabel = isRtl
    ? { delivered: 'تم التسليم', shipped: 'جارٍ الشحن', pending: 'قيد الانتظار' }
    : { delivered: 'Delivered', shipped: 'Shipped', pending: 'Pending' }

  const tabs = [
    { id: 'overview', label: isRtl ? 'نظرة عامة' : 'Overview', icon: faUser },
    { id: 'orders', label: isRtl ? 'طلباتي' : 'My Orders', icon: faShoppingBag },
    { id: 'favorites', label: isRtl ? 'المفضلة' : 'Favorites', icon: faHeart },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-[150] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative w-full max-w-2xl overflow-hidden"
            style={{ background: '#001621', border: '1px solid rgba(255,65,3,0.2)', maxHeight: '88vh', boxShadow: '0 40px 80px rgba(0,0,0,0.8)' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-orange" />
            
            {/* Close */}
            <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white/30 hover:text-orange transition-colors z-10">
              <FontAwesomeIcon icon={faTimes} />
            </button>

            {/* Header with user info */}
            <div className="p-6 pb-0" style={{ background: 'linear-gradient(135deg, #002030 0%, #001621 100%)' }}>
              <div className="flex items-start gap-5 mb-6">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-display font-bold text-white shrink-0 relative"
                  style={{ background: 'linear-gradient(135deg, #ff4103, #cc3300)', boxShadow: '0 0 0 3px rgba(255,65,3,0.2)' }}
                >
                  {user.avatar}
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center bg-yellow-500">
                    <FontAwesomeIcon icon={faCrown} style={{ fontSize: '0.5rem', color: '#fff' }} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-ar font-bold text-white capitalize" style={{ fontSize: '1.3rem' }}>{user.name}</h2>
                  <p className="font-ar text-white/40 text-sm mb-2">{user.email}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-ar font-semibold text-orange flex items-center gap-1 text-xs">
                      <FontAwesomeIcon icon={faStar} style={{ fontSize: '0.65rem' }} />
                      {user.points.toLocaleString()} {isRtl ? 'نقطة' : 'Points'}
                    </span>
                    <span className="font-ar text-white/25 text-xs" style={{ borderRight: isRtl ? 'none' : '1px solid rgba(255,255,255,0.1)', borderLeft: isRtl ? '1px solid rgba(255,255,255,0.1)' : 'none', paddingInline: '12px' }}>
                      {isRtl ? 'عضو منذ' : 'Member since'} {user.joinDate}
                    </span>
                  </div>
                </div>
                <button onClick={() => {}} className="font-ar text-white/30 hover:text-orange transition-colors p-2">
                  <FontAwesomeIcon icon={faEdit} />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                {tabs.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className="flex items-center gap-2 px-5 py-3 font-ar font-semibold text-sm transition-all relative"
                    style={{ color: activeTab === tab.id ? '#ff4103' : 'rgba(255,255,255,0.35)' }}
                  >
                    <FontAwesomeIcon icon={tab.icon} style={{ fontSize: '0.78rem' }} />
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-px bg-orange" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="overflow-y-auto" style={{ maxHeight: '400px' }}>
              <AnimatePresence mode="wait">
                <motion.div key={activeTab}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="p-6"
                >
                  {/* Overview */}
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          [user.orders.length, isRtl ? 'طلب' : 'Orders', faShoppingBag],
                          [favorites.length, isRtl ? 'مفضلة' : 'Favorites', faHeart],
                          [user.points, isRtl ? 'نقطة' : 'Points', faStar],
                        ].map(([val, label, icon]) => (
                          <div key={label} className="text-center p-4" style={{ background: '#002030', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <FontAwesomeIcon icon={icon} className="text-orange mb-2" style={{ fontSize: '1.2rem' }} />
                            <p className="font-display font-bold text-white text-2xl">{val}</p>
                            <p className="font-ar text-white/35 text-xs mt-1">{label}</p>
                          </div>
                        ))}
                      </div>

                      {/* Latest order */}
                      {user.orders.length > 0 && (
                        <div>
                          <p className="font-ar font-semibold text-white/50 uppercase tracking-widest text-xs mb-3">{isRtl ? 'آخر طلب' : 'Latest Order'}</p>
                          <div className="p-4 flex items-center justify-between" style={{ background: '#002030', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div>
                              <p className="font-ar font-bold text-white text-sm">{user.orders[0].product}</p>
                              <p className="font-ar text-white/40 text-xs">{user.orders[0].brand} · {user.orders[0].id}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-display font-bold text-white">{user.orders[0].price}</p>
                              <span className="font-ar font-semibold text-xs px-2 py-0.5" style={{ background: `${statusColor[user.orders[0].status]}18`, color: statusColor[user.orders[0].status], border: `1px solid ${statusColor[user.orders[0].status]}30` }}>
                                {statusLabel[user.orders[0].status]}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Orders */}
                  {activeTab === 'orders' && (
                    <div className="space-y-3">
                      {user.orders.length === 0 ? (
                        <div className="text-center py-10">
                          <FontAwesomeIcon icon={faShoppingBag} style={{ fontSize: '2.5rem', color: 'rgba(255,65,3,0.2)' }} />
                          <p className="font-ar text-white/30 mt-3">{isRtl ? 'لا توجد طلبات بعد' : 'No orders yet'}</p>
                        </div>
                      ) : user.orders.map(order => (
                        <div key={order.id} className="p-4 flex items-center justify-between" style={{ background: '#002030', border: '1px solid rgba(255,255,255,0.05)' }}>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center" style={{ background: 'rgba(255,65,3,0.08)', border: '1px solid rgba(255,65,3,0.15)' }}>
                              <FontAwesomeIcon icon={faShoppingBag} className="text-orange" style={{ fontSize: '0.85rem' }} />
                            </div>
                            <div>
                              <p className="font-ar font-bold text-white text-sm">{order.product}</p>
                              <p className="font-ar text-white/35 text-xs">{order.brand} · {order.id} · {order.date}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-display font-bold text-white mb-1">{order.price}</p>
                            <span className="font-ar font-semibold text-xs px-2 py-0.5"
                              style={{ background: `${statusColor[order.status]}15`, color: statusColor[order.status], border: `1px solid ${statusColor[order.status]}30` }}
                            >{statusLabel[order.status]}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Favorites */}
                  {activeTab === 'favorites' && (
                    <div className="space-y-3">
                      {favorites.length === 0 ? (
                        <div className="text-center py-10">
                          <FontAwesomeIcon icon={faHeart} style={{ fontSize: '2.5rem', color: 'rgba(255,65,3,0.2)' }} />
                          <p className="font-ar text-white/30 mt-3">{isRtl ? 'لا توجد مفضلات بعد' : 'No favorites yet'}</p>
                        </div>
                      ) : favorites.map(item => (
                        <div key={item.name} className="p-3 flex items-center gap-4" style={{ background: '#002030', border: '1px solid rgba(255,255,255,0.05)' }}>
                          <div className="w-14 h-14 flex items-center justify-center shrink-0" style={{ background: '#001621' }}>
                            <img src={item.image} alt={item.name} className="h-12 w-auto object-contain" style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))' }} />
                          </div>
                          <div className="flex-1">
                            <p className="font-ar font-bold text-white text-sm">{item.name}</p>
                            <p className="font-ar text-orange text-xs">{item.brand}</p>
                          </div>
                          <span className="font-display font-bold text-white">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <p className="font-ar text-white/25 text-xs">{isRtl ? `مرحباً، ${user.name} 👋` : `Welcome back, ${user.name} 👋`}</p>
              <button onClick={() => { logout(); onClose() }}
                className="flex items-center gap-2 font-ar font-semibold text-sm px-4 py-2 transition-all text-white/40 hover:text-red-400 hover:bg-red-400/08"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'; e.currentTarget.style.background = 'rgba(239,68,68,0.05)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'transparent' }}
              >
                <FontAwesomeIcon icon={faSignOutAlt} />
                {isRtl ? 'تسجيل الخروج' : 'Sign Out'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
