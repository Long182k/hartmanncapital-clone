'use client'

import { motion } from 'framer-motion'

/**
 * Hero Component - Hartmann Capital Clone
 * 
 * Implements the main hero section with:
 * - Full viewport height
 * - Main heading with design token typography
 * - Subheading and CTA button
 * - Framer Motion entrance animations
 * - Animated scroll indicator
 */
export default function Hero() {
  return (
    <header
      role="banner"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col items-center justify-center"
      style={{ backgroundColor: '#080618' }}
    >
      {/* Gradient glow effect */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0, 47, 255, 0.3) 0%, transparent 70%)'
        }}
      />
      
      <div className="container-hc relative z-10 max-w-5xl mx-auto text-center flex-1 flex flex-col justify-center pt-24">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="text-hero mb-8"
          style={{ 
            color: '#ECF5FF',
            fontSize: '128px',
            lineHeight: '108.8px',
            letterSpacing: '-3.84px',
            fontWeight: 400
          }}
        >
          The future belongs to those who invest in it
        </motion.h1>
        
        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="text-body-lg mb-12 max-w-3xl mx-auto"
          style={{ color: '#ECF5FF' }}
        >
          Hartmann Capital is the institutional gateway to early-stage frontier tech.
        </motion.p>
        
        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.62, 0.05, 0.01, 0.99] }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary inline-flex items-center gap-2"
          style={{ backgroundColor: '#1FA5FD' }}
          aria-label="Discover more about Hartmann Capital"
          onClick={() => {
            document.getElementById('offerings')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          Discover more
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 16 16" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path 
              d="M3 8H13M13 8L9 4M13 8L9 12" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span 
          className="text-xs uppercase tracking-widest opacity-50"
          style={{ color: '#ECF5FF' }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity, 
            ease: 'easeInOut' 
          }}
          className="w-6 h-10 rounded-full flex justify-center pt-2"
          style={{ border: '1px solid rgba(236, 245, 255, 0.3)' }}
        >
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3], y: [0, 12, 0] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
            className="w-1 h-2 rounded-full"
            style={{ backgroundColor: '#ECF5FF' }}
          />
        </motion.div>
      </motion.div>
    </header>
  )
}
