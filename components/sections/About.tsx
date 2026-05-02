'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { GlassCard } from '@/components/ui/GlassCard'

const stats = [
  { value: 15, suffix: '+', label: 'APIs Built' },
  { value: 50, suffix: '+', label: 'Components' },
  { value: 3, suffix: '', label: 'Projects Migrated' },
  { value: 2, suffix: '+', label: 'Years Experience' },
]

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView && ref.current) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      
      if (prefersReducedMotion) {
        ref.current.textContent = `${value}${suffix}`
        return
      }

      gsap.fromTo(
        ref.current,
        { textContent: 0 },
        {
          textContent: value,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          onUpdate: function () {
            if (ref.current) {
              ref.current.textContent = `${Math.round(Number(ref.current.textContent))}${suffix}`
            }
          },
        }
      )
    }
  }, [isInView, value, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-bg-base py-24 md:py-32"
      aria-labelledby="about-heading"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute left-10 top-20 text-[200px] font-bold text-amber-500/[0.02]">
        {'</>'}
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="mb-4 inline-block font-mono text-sm uppercase tracking-wider text-amber-500">
            About Me
          </span>
          <h2
            id="about-heading"
            className="font-display text-4xl font-bold text-text-white md:text-5xl"
          >
            Building the Future,<br />
            <span className="text-gradient">One Line at a Time</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-text-muted">
              I&apos;m a Full-Stack Developer based in Lahore, Pakistan, with a passion for 
              building elegant, performant web applications. With a strong foundation in 
              both frontend and backend technologies, I specialize in creating seamless 
              user experiences powered by robust architectures.
            </p>
            <p className="text-lg leading-relaxed text-text-muted">
              My journey in tech started during my Computer Science degree at the 
              University of Lahore, where I developed an AI-powered skincare recommendation 
              system for my thesis. Since then, I&apos;ve worked with UK-based clients and 
              am currently building apifreaks.com at JFREAKS.
            </p>
            <p className="text-lg leading-relaxed text-text-muted">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, 
              contributing to open source, or automating mundane tasks with Python scripts.
            </p>

            {/* Current work pill */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-3 rounded-full border border-border-default bg-bg-surface px-4 py-2"
            >
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
              </span>
              <span className="text-sm text-text-white">
                Currently at <span className="font-semibold text-amber-400">JFREAKS</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <GlassCard key={stat.label} className="text-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <div className="mb-2 font-display text-4xl font-bold text-amber-500 md:text-5xl">
                      <CountUp value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-text-muted">{stat.label}</div>
                  </motion.div>
                </GlassCard>
              ))}
            </div>

            {/* Decorative SVG brackets */}
            <div className="mt-8 flex justify-center gap-8 text-amber-500/20">
              <svg width="40" height="80" viewBox="0 0 40 80" fill="none">
                <path
                  d="M30 10 L10 10 L10 70 L30 70"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg width="40" height="80" viewBox="0 0 40 80" fill="none">
                <path
                  d="M10 10 L30 10 L30 70 L10 70"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
