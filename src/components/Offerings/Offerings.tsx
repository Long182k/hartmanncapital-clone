'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'

/**
 * Offerings Component - Hartmann Capital Clone
 * 
 * Displays the fund offerings with:
 * - Section header
 * - Sticky scroll fund cards
 * - Ventures and Digital Assets funds
 */

const funds = [
  {
    id: 'ventures',
    title: 'Hartmann Ventures',
    description: 'Hartmann Ventures invests at the frontier of technology, backing founders building the next era of human capability. Our core theses span Generative AI, Brain-Computer Interfaces, XR & Spatial Computing, Programmable Biology, and Robotics—transformations that will redefine how we work, create, connect, and build in the decades ahead.',
    link: '/hartmann-ventures',
    tags: ['Generative AI', 'BCI', 'XR', 'Robotics', 'Longevity']
  },
  {
    id: 'digital-assets',
    title: 'Digital Assets Fund',
    description: 'Our Digital Assets Fund provides institutional-grade exposure to the crypto ecosystem, focusing on infrastructure, DeFi primitives, and tokenized real-world assets. We combine deep on-chain analysis with macro insights to capture asymmetric opportunities in digital markets.',
    link: '/digital-assets-fund',
    tags: ['Crypto', 'DeFi', 'Infrastructure', 'RWA']
  }
]

export default function Offerings() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section 
      id="offerings"
      className="relative py-32"
      ref={containerRef}
    >
      <div className="container-hc">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="mb-20"
        >
          <h2 
            className="text-section mb-6"
            style={{ color: '#ECF5FF' }}
          >
            Discover our future-proof funds
          </h2>
          <p 
            className="text-body-lg max-w-2xl opacity-70"
            style={{ color: '#ECF5FF' }}
          >
            Strategic capital deployment across the most transformative technologies of our time.
          </p>
        </motion.div>

        {/* Fund Cards */}
        <div className="space-y-8">
          {funds.map((fund, index) => (
            <motion.div
              key={fund.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.62, 0.05, 0.01, 0.99] 
              }}
              className="sticky top-32 group"
              style={{ zIndex: index + 1 }}
            >
              <div 
                className="relative p-12 lg:p-16 overflow-hidden"
                style={{
                  backgroundColor: 'rgba(8, 6, 24, 0.7)',
                  border: '1px solid rgba(236, 245, 255, 0.08)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                {/* Background glow */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: 'radial-gradient(ellipse at center, rgba(0, 47, 255, 0.1) 0%, transparent 70%)'
                  }}
                />

                <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
                  <div>
                    {/* Fund number */}
                    <span 
                      className="text-sm font-medium mb-4 block opacity-50"
                      style={{ color: '#1FA5FD' }}
                    >
                      0{index + 1}
                    </span>

                    {/* Fund title */}
                    <h3 
                      className="text-card mb-6"
                      style={{ color: '#ECF5FF' }}
                    >
                      {fund.title}
                    </h3>

                    {/* Description */}
                    <p 
                      className="text-lg leading-relaxed mb-8 opacity-80"
                      style={{ color: '#ECF5FF' }}
                    >
                      {fund.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {fund.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-sm"
                          style={{
                            backgroundColor: 'rgba(0, 47, 255, 0.15)',
                            color: '#1FA5FD',
                            border: '1px solid rgba(0, 47, 255, 0.3)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA Link */}
                    <a
                      href={fund.link}
                      className="inline-flex items-center gap-3 text-lg group/link"
                      style={{ color: '#1FA5FD' }}
                    >
                      <span className="relative">
                        Learn more
                        <span 
                          className="absolute bottom-0 left-0 w-0 h-px group-hover/link:w-full transition-all duration-500"
                          style={{ backgroundColor: '#1FA5FD' }}
                        />
                      </span>
                      <svg 
                        width="20" 
                        height="20" 
                        viewBox="0 0 20 20" 
                        fill="none"
                        className="transform transition-transform group-hover/link:translate-x-1"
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
                  </div>

                  {/* Visual element placeholder */}
                  <div 
                    className="hidden lg:block aspect-square rounded-full"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, rgba(31, 165, 253, 0.2) 0%, rgba(0, 47, 255, 0.1) 50%, transparent 70%)`,
                      filter: 'blur(2px)'
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
