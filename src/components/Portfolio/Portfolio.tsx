'use client'

import { motion } from 'framer-motion'

/**
 * Portfolio Component - Hartmann Capital Clone
 * 
 * Grid of portfolio company logos with hover effects
 */

const portfolioCompanies = [
  { name: 'ShapesXR', category: 'XR/Spatial' },
  { name: 'Tripp', category: 'XR/Wellness' },
  { name: 'Squido', category: 'AI' },
  { name: 'Sinn', category: 'BCI' },
  { name: 'Cathedral Studios', category: 'Gaming' },
  { name: 'Mentra', category: 'AI/Wearables' },
  { name: 'PlaySafe ID', category: 'Gaming/Identity' },
  { name: 'Neural Link Labs', category: 'BCI' },
  { name: 'Spatial OS', category: 'Infrastructure' },
  { name: 'BioAge', category: 'Longevity' },
  { name: 'Retro Bio', category: 'Longevity' },
  { name: 'Automata', category: 'Robotics' }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.62, 0.05, 0.01, 0.99]
    }
  }
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32">
      <div className="container-hc">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="text-center mb-20"
        >
          <h2 
            className="text-section mb-6"
            style={{ color: '#ECF5FF' }}
          >
            Our portfolio
          </h2>
          <p 
            className="text-body-lg max-w-2xl mx-auto opacity-70"
            style={{ color: '#ECF5FF' }}
          >
            Backing founders at the frontier of human capability
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {portfolioCompanies.map((company) => (
            <motion.div
              key={company.name}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative aspect-square flex items-center justify-center cursor-pointer"
              style={{
                backgroundColor: 'rgba(8, 6, 24, 0.5)',
                border: '1px solid rgba(236, 245, 255, 0.08)'
              }}
            >
              {/* Hover glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle at center, rgba(0, 47, 255, 0.15) 0%, transparent 70%)'
                }}
              />

              {/* Content */}
              <div className="relative z-10 text-center p-6">
                <h3 
                  className="text-xl font-medium mb-2 transition-colors group-hover:text-cta"
                  style={{ color: '#ECF5FF' }}
                >
                  {company.name}
                </h3>
                <span 
                  className="text-xs uppercase tracking-widest opacity-50"
                  style={{ color: '#1FA5FD' }}
                >
                  {company.category}
                </span>
              </div>

              {/* Corner accent */}
              <div 
                className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(135deg, transparent 50%, rgba(31, 165, 253, 0.3) 50%)'
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a
            href="/portfolio"
            className="inline-flex items-center gap-3 text-lg group"
            style={{ color: '#1FA5FD' }}
          >
            <span className="relative">
              View full portfolio
              <span 
                className="absolute bottom-0 left-0 w-0 h-px group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: '#1FA5FD' }}
              />
            </span>
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 20 20" 
              fill="none"
              className="transform transition-transform group-hover:translate-x-1"
            >
              <path 
                d="M4 10H16M16 10L11 5M16 10L11 15" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
