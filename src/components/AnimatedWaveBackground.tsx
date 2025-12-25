'use client'

import { useEffect, useRef, useCallback } from 'react'

/**
 * AnimatedWaveBackground Component
 * 
 * Creates a dynamic animated ocean wave background with flowing 3D ribbon waves
 * Features: Filled gradient shapes, depth effect, smooth flowing motion
 */

interface Wave {
  baseY: number
  amplitude: number
  frequency: number
  phase: number
  speed: number
  thickness: number
  opacity: number
  colorTop: string
  colorBottom: string
  glowColor: string
  glowIntensity: number
}

export default function AnimatedWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  const timeRef = useRef<number>(0)

  const createWaves = useCallback((height: number): Wave[] => {
    // Create 3D ribbon-like waves with gradients - matching original Hartmann design
    return [
      // Wave 1 - Top right flowing wave
      {
        baseY: height * 0.35,
        amplitude: 80,
        frequency: 0.003,
        phase: 0,
        speed: 0.0003,
        thickness: height * 0.25,
        opacity: 0.7,
        colorTop: 'rgba(20, 120, 180, 0.6)',
        colorBottom: 'rgba(5, 30, 60, 0.1)',
        glowColor: 'rgba(30, 150, 200, 0.4)',
        glowIntensity: 40
      },
      // Wave 2 - Middle prominent wave
      {
        baseY: height * 0.55,
        amplitude: 100,
        frequency: 0.0025,
        phase: 1.5,
        speed: 0.00025,
        thickness: height * 0.3,
        opacity: 0.8,
        colorTop: 'rgba(25, 140, 200, 0.7)',
        colorBottom: 'rgba(5, 40, 80, 0.1)',
        glowColor: 'rgba(40, 170, 220, 0.5)',
        glowIntensity: 50
      },
      // Wave 3 - Bottom right wave (most prominent)
      {
        baseY: height * 0.78,
        amplitude: 120,
        frequency: 0.002,
        phase: 3,
        speed: 0.0002,
        thickness: height * 0.35,
        opacity: 0.9,
        colorTop: 'rgba(30, 160, 210, 0.8)',
        colorBottom: 'rgba(5, 50, 100, 0.1)',
        glowColor: 'rgba(50, 180, 230, 0.6)',
        glowIntensity: 60
      },
    ]
  }, [])

  const drawWave = useCallback((
    ctx: CanvasRenderingContext2D,
    wave: Wave,
    width: number,
    height: number,
    time: number
  ) => {
    ctx.save()
    
    // Add glow effect
    ctx.shadowBlur = wave.glowIntensity
    ctx.shadowColor = wave.glowColor
    
    // Build the wave path - top edge
    ctx.beginPath()
    
    const startX = -100
    const endX = width + 100
    const points: { x: number; y: number }[] = []
    
    // Calculate top edge points
    for (let x = startX; x <= endX; x += 5) {
      const waveOffset = 
        Math.sin(x * wave.frequency + wave.phase + time * wave.speed) * wave.amplitude +
        Math.sin(x * wave.frequency * 0.5 + wave.phase * 0.7 + time * wave.speed * 1.3) * (wave.amplitude * 0.3) +
        Math.sin(x * wave.frequency * 1.8 + wave.phase * 1.2 + time * wave.speed * 0.6) * (wave.amplitude * 0.15)
      
      points.push({ x, y: wave.baseY + waveOffset })
    }
    
    // Draw the top edge of the wave
    ctx.moveTo(points[0].x, points[0].y)
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y)
    }
    
    // Draw down to bottom edge (offset by thickness)
    for (let i = points.length - 1; i >= 0; i--) {
      ctx.lineTo(points[i].x, points[i].y + wave.thickness)
    }
    
    ctx.closePath()
    
    // Create gradient fill for 3D ribbon effect
    const gradient = ctx.createLinearGradient(0, wave.baseY - wave.amplitude, 0, wave.baseY + wave.thickness)
    gradient.addColorStop(0, wave.colorTop)
    gradient.addColorStop(0.3, wave.colorTop)
    gradient.addColorStop(0.7, wave.colorBottom)
    gradient.addColorStop(1, 'transparent')
    
    ctx.fillStyle = gradient
    ctx.globalAlpha = wave.opacity
    ctx.fill()
    
    // Add a bright edge highlight at the top of the wave
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y)
    }
    
    ctx.strokeStyle = wave.glowColor
    ctx.lineWidth = 2
    ctx.shadowBlur = wave.glowIntensity * 1.5
    ctx.shadowColor = wave.glowColor
    ctx.globalAlpha = wave.opacity * 0.8
    ctx.stroke()
    
    ctx.restore()
  }, [])

  const drawGradientBackground = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ) => {
    // Create dark gradient background
    const gradient = ctx.createLinearGradient(0, 0, 0, height)
    gradient.addColorStop(0, '#080618')
    gradient.addColorStop(0.3, '#0a0820')
    gradient.addColorStop(0.7, '#0c0a25')
    gradient.addColorStop(1, '#080618')
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)
    
    // Add subtle radial glow at bottom
    const radialGradient = ctx.createRadialGradient(
      width * 0.5, height * 1.2, 0,
      width * 0.5, height * 1.2, height * 0.8
    )
    radialGradient.addColorStop(0, 'rgba(31, 165, 253, 0.15)')
    radialGradient.addColorStop(0.5, 'rgba(31, 165, 253, 0.05)')
    radialGradient.addColorStop(1, 'transparent')
    
    ctx.fillStyle = radialGradient
    ctx.fillRect(0, 0, width, height)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let waves: Wave[] = []

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      
      ctx.scale(dpr, dpr)
      
      // Recreate waves for new dimensions
      waves = createWaves(rect.height)
    }

    const animate = () => {
      const rect = canvas.getBoundingClientRect()
      
      // Clear canvas
      ctx.clearRect(0, 0, rect.width, rect.height)
      
      // Draw background
      drawGradientBackground(ctx, rect.width, rect.height)
      
      // Draw all waves
      waves.forEach(wave => {
        drawWave(ctx, wave, rect.width, rect.height, timeRef.current)
      })
      
      // Increment time for animation
      timeRef.current += 16 // ~60fps timing
      
      animationRef.current = requestAnimationFrame(animate)
    }

    // Initial setup
    resize()
    animate()

    // Handle window resize
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationRef.current)
    }
  }, [createWaves, drawWave, drawGradientBackground])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ 
        pointerEvents: 'none',
        zIndex: 0
      }}
      aria-hidden="true"
    />
  )
}
