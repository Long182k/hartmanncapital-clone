'use client'

import { motion } from 'framer-motion'

/**
 * Footer Component - Hartmann Capital Clone
 * 
 * Site footer with:
 * - Contact emails
 * - Navigation links
 * - Social icons
 * - Legal links
 * - Disclaimer
 */

const footerLinks = {
  offerings: [
    { label: 'Hartmann Ventures', href: '/hartmann-ventures' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'About', href: '/about' },
    { label: 'News & Insights', href: '/news-insights' },
    { label: 'Contact', href: '/contact' }
  ],
  legal: [
    { label: 'Privacy Statement', href: '/legal/privacy-statement' },
    { label: 'Terms of Use', href: '/legal/terms-of-use' }
  ]
}

const socialLinks = [
  { 
    name: 'X', 
    href: 'https://x.com/hartmannvcap',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  { 
    name: 'LinkedIn', 
    href: 'https://linkedin.com/company/hartmanncapital',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    )
  },
  { 
    name: 'YouTube', 
    href: 'https://youtube.com/@hartmanncapital',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    )
  },
  { 
    name: 'Instagram', 
    href: 'https://instagram.com/hartmanncapital',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    )
  }
]

export default function Footer() {
  return (
    <footer 
      className="pt-20 pb-10"
      style={{ 
        borderTop: '1px solid rgba(236, 245, 255, 0.08)'
      }}
    >
      <div className="container-hc">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Contact Emails */}
          <div>
            <h4 
              className="text-sm uppercase tracking-widest mb-6 opacity-50"
              style={{ color: '#ECF5FF' }}
            >
              General Inquiries
            </h4>
            <a 
              href="mailto:hq@hartmanncapital.com"
              className="text-lg hover:text-cta transition-colors"
              style={{ color: '#ECF5FF' }}
            >
              hq@hartmanncapital.com
            </a>
          </div>

          <div>
            <h4 
              className="text-sm uppercase tracking-widest mb-6 opacity-50"
              style={{ color: '#ECF5FF' }}
            >
              Press
            </h4>
            <a 
              href="mailto:press@hartmanncapital.com"
              className="text-lg hover:text-cta transition-colors"
              style={{ color: '#ECF5FF' }}
            >
              press@hartmanncapital.com
            </a>
          </div>

          <div>
            <h4 
              className="text-sm uppercase tracking-widest mb-6 opacity-50"
              style={{ color: '#ECF5FF' }}
            >
              Our Investors
            </h4>
            <a 
              href="mailto:invest@hartmanncapital.com"
              className="text-lg hover:text-cta transition-colors"
              style={{ color: '#ECF5FF' }}
            >
              invest@hartmanncapital.com
            </a>
          </div>

          {/* Social Links */}
          <div>
            <h4 
              className="text-sm uppercase tracking-widest mb-6 opacity-50"
              style={{ color: '#ECF5FF' }}
            >
              Follow us
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 flex items-center justify-center transition-colors hover:text-cta"
                  style={{ 
                    color: '#ECF5FF',
                    border: '1px solid rgba(236, 245, 255, 0.2)'
                  }}
                  aria-label={`Follow us on ${social.name}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Secondary Links */}
        <div className="flex flex-wrap gap-x-8 gap-y-4 mb-12">
          {footerLinks.offerings.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm opacity-60 hover:opacity-100 transition-opacity"
              style={{ color: '#ECF5FF' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Legal Disclaimer */}
        <div 
          className="text-xs leading-relaxed opacity-40 mb-12 max-w-4xl"
          style={{ color: '#ECF5FF' }}
        >
          This website is a general communication for informational purposes only and is not and should not be construed as advice or a recommendation concerning any security or other asset, or an offer to sell, or the solicitation of an offer to buy, any security, product, service of Hartmann Capital (together with its subsidiaries and affiliates, "Hartmann") or any fund for which Hartmann Capital serves as investment manager or general partner, whether existing or contemplated, for which an offer can be made only by such fund's confidential private placement memorandum and in compliance with applicable law. Hartmann Capital is not registered as an investment adviser with the U.S. Securities and Exchange Commission. Hartmann Capital is federally exempt under the Investment Company Act, Section 3 (c)(1) Rule 506 (c), therefore, is not required to register with the SEC or any state regulatory agency.
        </div>

        {/* Bottom Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8" style={{ borderTop: '1px solid rgba(236, 245, 255, 0.08)' }}>
          {/* Legal Links */}
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs opacity-50 hover:opacity-100 transition-opacity"
                style={{ color: '#ECF5FF' }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Credits */}
          <div className="flex gap-6 text-xs opacity-50" style={{ color: '#ECF5FF' }}>
            <a href="https://www.dylanbrouwer.design/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
              Design by Dylan
            </a>
            <a href="https://dennissnellenberg.com/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
              Code by Dennis
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
