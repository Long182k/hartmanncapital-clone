'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Navigation Component - Hartmann Capital Clone
 * 
 * Sticky header with:
 * - Logo on left
 * - Nav links center
 * - Contact button right
 * - Glassmorphism backdrop blur
 * - Mobile hamburger menu
 */

const navLinks = [
  { 
    label: 'Offerings', 
    href: '#offerings',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Hartmann Ventures', href: '#ventures' },
      { label: 'Digital Assets Fund', href: '#digital-assets' }
    ]
  },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'News & Insights', href: '#news' }
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.62, 0.05, 0.01, 0.99] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass' : ''
      }`}
      style={{
        backgroundColor: isScrolled ? 'rgba(8, 6, 24, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none'
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-hc flex items-center justify-between py-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:scale-105"
          >
            <circle cx="20" cy="20" r="18" stroke="#ECF5FF" strokeWidth="2" />
            <path
              d="M12 14H18V26H12V14ZM22 14H28V26H22V14ZM18 18H22V22H18V18Z"
              fill="#ECF5FF"
            />
          </svg>
          <span 
            className="text-lg font-medium tracking-tight"
            style={{ color: '#ECF5FF' }}
          >
            Hartmann Capital
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a
                href={link.href}
                className="nav-link relative py-2 text-nav"
                style={{ color: '#ECF5FF' }}
              >
                <span className="relative">
                  {link.label}
                  <span className="nav-underline" />
                </span>
                {link.hasDropdown && (
                  <svg
                    className="inline-block ml-1 w-3 h-3 transition-transform"
                    style={{ transform: activeDropdown === link.label ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    fill="none"
                    viewBox="0 0 12 12"
                  >
                    <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </a>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {link.hasDropdown && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 py-3 px-4 min-w-[200px] glass"
                    style={{
                      backgroundColor: 'rgba(8, 6, 24, 0.95)',
                      border: '1px solid rgba(236, 245, 255, 0.1)'
                    }}
                  >
                    {link.dropdownItems?.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block py-2 px-2 text-sm transition-colors hover:text-cta"
                        style={{ color: '#ECF5FF' }}
                      >
                        {item.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Contact Button */}
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="hidden lg:inline-flex btn-primary items-center gap-2"
          style={{ backgroundColor: '#1FA5FD' }}
        >
          Contact
        </motion.a>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span
              className={`w-full h-0.5 bg-ice transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
              style={{ backgroundColor: '#ECF5FF' }}
            />
            <span
              className={`w-full h-0.5 transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
              style={{ backgroundColor: '#ECF5FF' }}
            />
            <span
              className={`w-full h-0.5 bg-ice transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
              style={{ backgroundColor: '#ECF5FF' }}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass overflow-hidden"
            style={{ backgroundColor: 'rgba(8, 6, 24, 0.98)' }}
          >
            <div className="container-hc py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-lg py-2"
                  style={{ color: '#ECF5FF' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="btn-primary text-center mt-4"
                style={{ backgroundColor: '#1FA5FD' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
