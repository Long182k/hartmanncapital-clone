'use client'

import { motion } from 'framer-motion'

/**
 * FeaturedIn Component - Hartmann Capital Clone
 * 
 * Media logos marquee showing press mentions
 * Infinite horizontal scroll animation
 */

const mediaLogos = [
  { name: 'Bloomberg', width: 140 },
  { name: 'Forbes', width: 100 },
  { name: 'TechCrunch', width: 130 },
  { name: 'CoinDesk', width: 110 },
  { name: 'The Block', width: 120 },
  { name: 'Decrypt', width: 100 },
  { name: 'Wired', width: 90 },
  { name: 'VentureBeat', width: 130 }
]

export default function FeaturedIn() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container-hc mb-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-sm uppercase tracking-widest text-center"
          style={{ color: '#ECF5FF' }}
        >
          Featured in
        </motion.p>
      </div>

      {/* Marquee container */}
      <div className="relative">
        {/* Fade edges */}
        <div 
          className="absolute left-0 top-0 bottom-0 w-32 z-10"
          style={{
            background: 'linear-gradient(to right, #080618 0%, transparent 100%)'
          }}
        />
        <div 
          className="absolute right-0 top-0 bottom-0 w-32 z-10"
          style={{
            background: 'linear-gradient(to left, #080618 0%, transparent 100%)'
          }}
        />

        {/* Scrolling logos */}
        <div className="flex">
          <motion.div
            animate={{ x: [0, -50 * mediaLogos.length * 3] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="flex items-center gap-16 py-8"
          >
            {/* Triple the logos for seamless loop */}
            {[...mediaLogos, ...mediaLogos, ...mediaLogos].map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className="flex-shrink-0 opacity-40 hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                style={{ 
                  width: logo.width,
                  color: '#ECF5FF'
                }}
              >
                <span className="text-xl font-medium tracking-tight whitespace-nowrap">
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
