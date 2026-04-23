import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faClock } from '@fortawesome/free-solid-svg-icons'

export default function BlogCard({ image, title, excerpt, date, readTime, category, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group cursor-pointer bg-white overflow-hidden flex flex-col"
      style={{
        boxShadow: '0 2px 20px rgba(14,14,26,0.05)',
        transition: 'transform 0.4s cubic-bezier(0.34,1.26,0.64,1), box-shadow 0.4s ease',
      }}
      whileHover={{ y: -7 }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 16px 50px rgba(14,14,26,0.12)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 20px rgba(14,14,26,0.05)'}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-56 shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          style={{ transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.09)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(14,14,26,0.45) 0%, transparent 60%)' }}
        />
        <div className="absolute top-4 left-4">
          <span
            className="font-body font-bold uppercase"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.28em',
              background: '#fff',
              color: '#a07830',
              padding: '5px 12px',
              boxShadow: '0 2px 8px rgba(14,14,26,0.1)',
            }}
          >
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-1">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-body" style={{ fontSize: '0.72rem', color: '#9090a8', letterSpacing: '0.15em' }}>
            {date}
          </span>
          <span style={{ width: 3, height: 3, borderRadius: '50%', background: '#c9a84c', display: 'block' }} />
          <span className="font-body flex items-center gap-1.5" style={{ fontSize: '0.72rem', color: '#9090a8' }}>
            <FontAwesomeIcon icon={faClock} style={{ fontSize: '0.6rem', color: '#c9a84c' }} />
            {readTime}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-display mb-4 flex-1"
          style={{
            fontSize: '1.25rem',
            fontWeight: 500,
            color: '#0e0e1a',
            lineHeight: 1.25,
            transition: 'color 0.3s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#a07830'}
          onMouseLeave={e => e.currentTarget.style.color = '#0e0e1a'}
        >
          {title}
        </h3>

        {/* Excerpt */}
        <p
          className="font-body mb-6"
          style={{ fontSize: '0.9rem', color: '#9090a8', lineHeight: 1.7 }}
        >
          {excerpt}
        </p>

        {/* Read more */}
        <div
          className="flex items-center gap-2 pt-5 font-body font-semibold group-hover:gap-4 transition-all duration-300"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#a07830',
            borderTop: '1px solid #e4ddd0',
          }}
        >
          Read More
          <FontAwesomeIcon
            icon={faArrowRight}
            style={{ fontSize: '0.7rem', transition: 'transform 0.3s' }}
            className="group-hover:translate-x-1.5"
          />
        </div>
      </div>
    </motion.article>
  )
}
