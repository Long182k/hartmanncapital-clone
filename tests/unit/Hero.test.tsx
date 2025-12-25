/**
 * Hero Component Tests - RED STATE
 * These tests must FAIL before implementation exists
 * 
 * Testing against design-tokens.json source of truth:
 * - Hero heading: "The future belongs to those who prepare for it today"
 * - Background: #080618 (space)
 * - Text: #ECF5FF (ice)
 * - Font size: 128px
 */

import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '@/components/Hero/Hero'
import designTokens from '../../design-tokens.json'

describe('Hero Component', () => {
  describe('Structure', () => {
    it('should render the main heading with correct text', () => {
      render(<Hero />)
      
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveTextContent(designTokens.content.hero.heading)
    })

    it('should render the subheading text', () => {
      render(<Hero />)
      
      const subheading = screen.getByText(/institutional gateway/i)
      expect(subheading).toBeInTheDocument()
    })

    it('should render the CTA button with correct text', () => {
      render(<Hero />)
      
      const ctaButton = screen.getByRole('button', { name: /discover more/i })
      expect(ctaButton).toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    it('should have correct background color from design tokens', () => {
      render(<Hero />)
      
      const heroSection = screen.getByTestId('hero-section')
      expect(heroSection).toHaveStyle({
        backgroundColor: designTokens.colors.background.primary
      })
    })

    it('should have text color matching ice blue token', () => {
      render(<Hero />)
      
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveStyle({
        color: designTokens.colors.text.primary
      })
    })

    it('should have hero font size of 128px', () => {
      render(<Hero />)
      
      const heading = screen.getByRole('heading', { level: 1 })
      const computedStyle = window.getComputedStyle(heading)
      expect(computedStyle.fontSize).toBe(designTokens.typography.heroHeading.fontSize)
    })

    it('should have correct letter spacing', () => {
      render(<Hero />)
      
      const heading = screen.getByRole('heading', { level: 1 })
      const computedStyle = window.getComputedStyle(heading)
      expect(computedStyle.letterSpacing).toBe(designTokens.typography.heroHeading.letterSpacing)
    })
  })

  describe('Accessibility', () => {
    it('should have proper landmark structure', () => {
      render(<Hero />)
      
      const section = screen.getByRole('banner')
      expect(section).toBeInTheDocument()
    })

    it('should have accessible CTA button', () => {
      render(<Hero />)
      
      const button = screen.getByRole('button')
      expect(button).toHaveAccessibleName()
    })
  })
})
