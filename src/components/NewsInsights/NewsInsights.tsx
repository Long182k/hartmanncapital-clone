'use client'

import { motion } from 'framer-motion'

/**
 * NewsInsights Component - Hartmann Capital Clone
 * 
 * Blog post cards grid with latest articles
 */

const articles = [
  {
    title: 'The AI Revolution Reshaping Gaming | Q3 2025 Report',
    date: 'December 2024',
    category: 'Report',
    excerpt: 'How artificial intelligence is transforming game development, player experiences, and the economics of the gaming industry.'
  },
  {
    title: 'AI\'s New Interface: Smart Glasses, the Shift Beyond Screens, and Why We Backed Mentra',
    date: 'November 2024',
    category: 'Investment',
    excerpt: 'Our thesis on why wearable AI interfaces represent the next paradigm shift in human-computer interaction.'
  },
  {
    title: 'PlaySafe ID: The Identity Infrastructure for Games',
    date: 'October 2024',
    category: 'Investment',
    excerpt: 'Why gaming needs a new identity layer and how PlaySafe ID is building it.'
  },
  {
    title: 'Before the Flood: The System is Repricing',
    date: 'September 2024',
    category: 'Insights',
    excerpt: 'Market analysis on the macro trends reshaping technology investment landscapes.'
  },
  {
    title: 'AI Agents Will Run Your Business— Sooner Than You Think',
    date: 'August 2024',
    category: 'AI',
    excerpt: 'The rise of autonomous AI agents and their implications for enterprise software.'
  },
  {
    title: 'GenAI in Gaming Industry Report: Q1 2025',
    date: 'July 2024',
    category: 'Report',
    excerpt: 'Comprehensive analysis of generative AI adoption across the gaming ecosystem.'
  }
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

export default function NewsInsights() {
  return (
    <section id="news" className="py-32">
      <div className="container-hc">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="mb-20"
        >
          <h2 
            className="text-section mb-6"
            style={{ color: '#ECF5FF' }}
          >
            Explore our latest news & insights
          </h2>
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {articles.map((article) => (
            <motion.article
              key={article.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              {/* Thumbnail placeholder */}
              <div 
                className="aspect-video mb-6 overflow-hidden"
                style={{
                  backgroundColor: 'rgba(8, 6, 24, 0.8)',
                  border: '1px solid rgba(236, 245, 255, 0.08)'
                }}
              >
                <div 
                  className="w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 47, 255, 0.1) 0%, rgba(31, 165, 253, 0.1) 100%)'
                  }}
                >
                  <span 
                    className="text-3xl opacity-30"
                    style={{ color: '#1FA5FD' }}
                  >
                    HC
                  </span>
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-3">
                <span 
                  className="text-xs uppercase tracking-widest"
                  style={{ color: '#1FA5FD' }}
                >
                  {article.category}
                </span>
                <span 
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: 'rgba(236, 245, 255, 0.3)' }}
                />
                <span 
                  className="text-xs opacity-50"
                  style={{ color: '#ECF5FF' }}
                >
                  {article.date}
                </span>
              </div>

              {/* Title */}
              <h3 
                className="text-xl font-medium mb-3 leading-tight transition-colors group-hover:text-cta"
                style={{ color: '#ECF5FF' }}
              >
                {article.title}
              </h3>

              {/* Excerpt */}
              <p 
                className="text-sm opacity-60 leading-relaxed"
                style={{ color: '#ECF5FF' }}
              >
                {article.excerpt}
              </p>

              {/* Read more link */}
              <div className="mt-4">
                <span 
                  className="inline-flex items-center gap-2 text-sm group-hover:gap-3 transition-all"
                  style={{ color: '#1FA5FD' }}
                >
                  Read more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7H11M11 7L8 4M11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
