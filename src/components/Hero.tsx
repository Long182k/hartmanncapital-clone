'use client'

import { motion } from 'framer-motion'
import AnimatedWaveBackground from './AnimatedWaveBackground'

/**
 * Hero Component - Hartmann Capital Clone
 * 
 * Implements the main hero section matching the original design:
 * - Full viewport height with dark gradient background
 * - Left-aligned main heading
 * - Bottom-left positioned subheading and CTA link
 * - CSS-based blue wave/glow effect
 */
export default function Hero() {
  return (
    <header
      role="banner"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ 
        backgroundColor: '#080618'
      }}
    >
      {/* Animated wave background */}
      <AnimatedWaveBackground />
      
      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 flex-1 flex flex-col justify-center pt-24">
        {/* Main Heading - Left aligned */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="max-w-4xl"
          style={{ 
            color: '#ECF5FF',
            fontSize: 'clamp(48px, 8vw, 96px)',
            lineHeight: '0.95',
            letterSpacing: '-0.03em',
            fontWeight: 400,
            fontFamily: 'var(--font-primary)',
            textAlign: 'left'
          }}
        >
          The future<br />
          belongs to those<br />
          who invest in it
        </motion.h1>
      </div>
      
      {/* Bottom Section - Subheading and CTA */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 lg:px-8 pb-16">
        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="text-left max-w-md mb-6"
          style={{ 
            color: '#ECF5FF',
            fontSize: '16px',
            lineHeight: '1.5',
            fontWeight: 400
          }}
        >
          Hartmann Capital is the institutional<br />
          gateway to early-stage frontier tech.
        </motion.p>
        
        {/* CTA Link */}
        <motion.a
          href="#offerings"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="inline-flex items-center gap-2 group cursor-pointer"
          style={{ color: '#1FA5FD' }}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('offerings')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <span className="text-[15px] font-normal">Discover more</span>
          <motion.svg 
            width="12" 
            height="12" 
            viewBox="0 0 12 12" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="group-hover:translate-y-0.5 transition-transform"
          >
            <path 
              d="M6 2V10M6 10L2 6M6 10L10 6" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.a>
      </div>
    </header>
  )
}
