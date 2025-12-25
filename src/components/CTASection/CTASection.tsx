'use client'

import { motion } from 'framer-motion'

/**
 * CTASection Component - Hartmann Capital Clone
 * 
 * Final call-to-action section with large heading and contact link
 */

export default function CTASection() {
  return (
    <section id="contact" className="py-40 relative overflow-hidden">
      {/* Background glow */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 60%, rgba(0, 47, 255, 0.2) 0%, transparent 70%)'
        }}
      />

      <div className="container-hc relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="text-center"
        >
          <h2 
            className="text-section mb-12"
            style={{ color: '#ECF5FF' }}
          >
            Learn more about our offerings
          </h2>

          {/* Large CTA Link */}
          <motion.a
            href="mailto:hq@hartmanncapital.com"
            whileHover={{ scale: 1.02 }}
            className="inline-flex items-center gap-6 group"
          >
            <span 
              className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight transition-colors group-hover:text-cta"
              style={{ color: '#ECF5FF' }}
            >
              Get in touch
            </span>
            
            {/* Arrow icon */}
            <motion.div
              className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
              style={{
                backgroundColor: '#1FA5FD'
              }}
              whileHover={{ backgroundColor: '#3db3fd' }}
            >
              <svg 
                width="28" 
                height="28" 
                viewBox="0 0 28 28" 
                fill="none"
                className="transform -rotate-45"
              >
                <path 
                  d="M6 14H22M22 14L15 7M22 14L15 21" 
                  stroke="#080618" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
