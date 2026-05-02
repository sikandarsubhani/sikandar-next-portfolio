'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TypingAnimation } from '@/components/ui/TypingAnimation'
import { ParticleCanvas } from '@/components/ui/ParticleCanvas'

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  { href: 'https://github.com/sikandarsubhani', icon: Github, label: 'GitHub' },
  { href: 'https://linkedin.com/in/msikandarsubhani37', icon: Linkedin, label: 'LinkedIn' },
  { href: 'mailto:sikandarsubhani37@gmail.com', icon: Mail, label: 'Email' },
]

export function Hero() {
  const underlineRef = useRef<SVGPathElement>(null)
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // GSAP underline animation
    if (underlineRef.current) {
      gsap.fromTo(
        underlineRef.current,
        { strokeDashoffset: 300 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out',
          delay: 0.5,
        }
      )
    }

    // Parallax effect
    if (containerRef.current) {
      gsap.to('.hero-content', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="grain relative flex min-h-[100dvh] items-center overflow-hidden bg-bg-base"
      aria-label="Hero section"
    >
      <ParticleCanvas />
      
      {/* Radial gradient */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="hero-content relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-8">
        {/* Left content - 55% */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="pulse-glow inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Available for work
            </span>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mb-4"
          >
            <h1 className="font-display text-6xl font-black uppercase tracking-tight text-text-white md:text-7xl lg:text-8xl">
              SIKANDAR
            </h1>
            <svg
              className="absolute -bottom-2 left-0 w-full max-w-md"
              viewBox="0 0 300 20"
              fill="none"
            >
              <path
                ref={underlineRef}
                d="M0 10 Q75 0, 150 10 T300 10"
                stroke="#F59E0B"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="300"
                strokeDashoffset="300"
              />
            </svg>
          </motion.div>

          {/* Typing animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-6"
          >
            <TypingAnimation className="font-mono text-xl text-amber-400 md:text-2xl" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8 max-w-lg text-lg text-text-muted md:text-xl"
          >
            I build fast, scalable web products — and obsess over the details.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-8 flex flex-wrap gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-amber-500 font-semibold text-bg-base hover:bg-amber-400"
            >
              <a href="#projects">
                View My Work
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border-hover bg-transparent text-text-white hover:bg-bg-elevated hover:text-amber-500"
            >
              <a href="/sikandar-cv.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex gap-4"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-text-muted transition-all hover:border-amber-500 hover:text-amber-500"
                aria-label={link.label}
              >
                <link.icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right content - 45% */}
        <div className="relative hidden items-center justify-center lg:col-span-5 lg:flex">
          {/* Abstract geometric avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <svg
              width="400"
              height="400"
              viewBox="0 0 400 400"
              fill="none"
              className="animate-spin-slow"
              style={{ animationDuration: '30s' }}
            >
              {/* Outer ring */}
              <circle
                cx="200"
                cy="200"
                r="180"
                stroke="#F59E0B"
                strokeWidth="1"
                strokeDasharray="10 5"
                opacity="0.3"
              />
              {/* Middle ring */}
              <circle
                cx="200"
                cy="200"
                r="140"
                stroke="#FBBF24"
                strokeWidth="2"
                opacity="0.4"
              />
              {/* Inner shapes */}
              <polygon
                points="200,60 340,260 60,260"
                stroke="#F59E0B"
                strokeWidth="2"
                fill="none"
                opacity="0.6"
              />
              <polygon
                points="200,340 60,140 340,140"
                stroke="#FBBF24"
                strokeWidth="2"
                fill="none"
                opacity="0.4"
              />
              {/* Center */}
              <circle
                cx="200"
                cy="200"
                r="40"
                fill="url(#centerGradient)"
                opacity="0.8"
              />
              <defs>
                <radialGradient id="centerGradient">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#78350F" />
                </radialGradient>
              </defs>
            </svg>

            {/* Orbiting skill pills */}
            {['React', 'Node.js', 'TypeScript', 'Next.js'].map((skill, i) => (
              <motion.div
                key={skill}
                className="absolute rounded-full border border-amber-500/30 bg-bg-elevated/80 px-3 py-1 text-xs font-medium text-amber-400 backdrop-blur-sm"
                style={{
                  top: `${20 + i * 20}%`,
                  left: i % 2 === 0 ? '-20%' : '90%',
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  delay: i * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-text-muted"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
