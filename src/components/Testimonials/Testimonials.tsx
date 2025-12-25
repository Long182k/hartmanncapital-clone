'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

/**
 * Testimonials Component - Hartmann Capital Clone
 * 
 * Founder testimonials carousel with photos and quotes
 */

const testimonials = [
  {
    name: 'Almir Brljak',
    role: 'Co-Founder & CEO',
    company: 'ShapesXR',
    quote: 'Hartmann Capital understood our vision for spatial computing from day one. Their deep expertise in XR and hands-on support have been invaluable to our growth.',
    image: null
  },
  {
    name: 'Jonathan Ovadia',
    role: 'Founder',
    company: 'Tripp',
    quote: 'Felix and the team bring unmatched insight into the intersection of wellness and emerging technology. They\'re true partners in building the future.',
    image: null
  },
  {
    name: 'Nanea Reeves',
    role: 'CEO',
    company: 'Tripp',
    quote: 'The Hartmann team combines strategic thinking with genuine founder empathy. They\'ve been instrumental in our journey.',
    image: null
  },
  {
    name: 'Inga Petryaevskaya',
    role: 'Co-Founder',
    company: 'Squido',
    quote: 'Working with Hartmann Capital has accelerated our AI development significantly. Their network and expertise opened doors we couldn\'t have accessed alone.',
    image: null
  },
  {
    name: 'Daria Shapovalova',
    role: 'Co-Founder',
    company: 'FFFACE.ME',
    quote: 'Hartmann Capital\'s understanding of the digital fashion and XR space is exceptional. They\'re true visionaries.',
    image: null
  }
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-32 overflow-hidden">
      <div className="container-hc">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
          className="text-center mb-20"
        >
          <h2 
            className="text-section mb-6"
            style={{ color: '#ECF5FF' }}
          >
            Founders that believe in us
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="text-center px-8"
          >
            {/* Quote */}
            <blockquote 
              className="text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-12 font-light"
              style={{ color: '#ECF5FF' }}
            >
              &ldquo;{testimonials[activeIndex].quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center gap-3">
              {/* Avatar placeholder */}
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-medium"
                style={{ 
                  backgroundColor: 'rgba(31, 165, 253, 0.2)',
                  color: '#1FA5FD'
                }}
              >
                {testimonials[activeIndex].name.split(' ').map(n => n[0]).join('')}
              </div>
              
              <div>
                <p 
                  className="text-lg font-medium"
                  style={{ color: '#ECF5FF' }}
                >
                  {testimonials[activeIndex].name}
                </p>
                <p 
                  className="text-sm opacity-60"
                  style={{ color: '#ECF5FF' }}
                >
                  {testimonials[activeIndex].role}, {testimonials[activeIndex].company}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 flex items-center justify-center transition-all hover:scale-110"
              style={{
                border: '1px solid rgba(236, 245, 255, 0.2)',
                color: '#ECF5FF'
              }}
              aria-label="Previous testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 4L6 10L12 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeIndex ? 'w-6' : ''
                  }`}
                  style={{
                    backgroundColor: index === activeIndex ? '#1FA5FD' : 'rgba(236, 245, 255, 0.3)'
                  }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 flex items-center justify-center transition-all hover:scale-110"
              style={{
                border: '1px solid rgba(236, 245, 255, 0.2)',
                color: '#ECF5FF'
              }}
              aria-label="Next testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 4L14 10L8 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
