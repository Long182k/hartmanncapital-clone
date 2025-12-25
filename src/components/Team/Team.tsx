'use client'

import { motion } from 'framer-motion'

/**
 * Team Component - Hartmann Capital Clone
 * 
 * Team member cards with photos and bios
 */

const teamMembers = [
  {
    name: 'Felix Hartmann',
    role: 'Founder & Managing Partner',
    bio: 'Felix founded Hartmann Capital in 2018 at the age of 23, launching one of the earliest crypto hedge funds directly from his bedroom. Starting with around $200k, he scaled Hartmann Capital into a ~$50 million frontier tech investment firm. Since 2022, he has expanded into early-stage venture investing, positioning Hartmann Capital in the top decile of its vintage cohort.',
    featured: true
  },
  {
    name: 'Daniel Derzic',
    role: 'Partner',
    bio: 'Investment strategy and portfolio management with deep expertise in digital assets and DeFi protocols.',
    featured: false
  },
  {
    name: 'JP Minetos',
    role: 'Partner',
    bio: 'Focus on early-stage venture deals across AI, XR, and spatial computing sectors.',
    featured: false
  },
  {
    name: 'Anand Dass',
    role: 'Advisor',
    bio: 'Strategic advisor with extensive experience in technology investments and startup growth.',
    featured: false
  },
  {
    name: 'Roberto Nickson',
    role: 'Creative Director',
    bio: 'Brand strategy and creative direction for portfolio companies and Hartmann Capital.',
    featured: false
  },
  {
    name: 'David Linden',
    role: 'Advisor',
    bio: 'Advisor specializing in longevity science and biotechnology investments.',
    featured: false
  }
]

export default function Team() {
  return (
    <section id="about" className="py-32">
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
            Team
          </h2>
        </motion.div>

        {/* Featured Member - Felix */}
        {teamMembers.filter(m => m.featured).map((member) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-20 grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Photo placeholder */}
            <div 
              className="aspect-[4/5] flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(31, 165, 253, 0.1) 0%, rgba(0, 47, 255, 0.1) 100%)',
                border: '1px solid rgba(236, 245, 255, 0.08)'
              }}
            >
              <span 
                className="text-8xl font-light opacity-30"
                style={{ color: '#1FA5FD' }}
              >
                FH
              </span>
            </div>

            {/* Bio */}
            <div>
              <h3 
                className="text-card mb-4"
                style={{ color: '#ECF5FF' }}
              >
                {member.name}
              </h3>
              <p 
                className="text-lg mb-6"
                style={{ color: '#1FA5FD' }}
              >
                {member.role}
              </p>
              <p 
                className="text-lg leading-relaxed opacity-80"
                style={{ color: '#ECF5FF' }}
              >
                {member.bio}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Other Team Members Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {teamMembers.filter(m => !m.featured).map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8"
              style={{
                backgroundColor: 'rgba(8, 6, 24, 0.5)',
                border: '1px solid rgba(236, 245, 255, 0.08)'
              }}
            >
              {/* Avatar */}
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-medium mb-6 transition-transform group-hover:scale-105"
                style={{ 
                  backgroundColor: 'rgba(31, 165, 253, 0.15)',
                  color: '#1FA5FD'
                }}
              >
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>

              <h4 
                className="text-xl font-medium mb-2"
                style={{ color: '#ECF5FF' }}
              >
                {member.name}
              </h4>
              <p 
                className="text-sm mb-4"
                style={{ color: '#1FA5FD' }}
              >
                {member.role}
              </p>
              <p 
                className="text-sm opacity-70 leading-relaxed"
                style={{ color: '#ECF5FF' }}
              >
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
