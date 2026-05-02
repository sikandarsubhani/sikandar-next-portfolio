'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Briefcase, GraduationCap } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { experiences } from '@/data/experience'

gsap.registerPlugin(ScrollTrigger)

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGLineElement>(null)

  useEffect(() => {
    if (lineRef.current && timelineRef.current) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) return

      gsap.fromTo(
        lineRef.current,
        { strokeDashoffset: 800 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        }
      )
    }
  }, [])

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-bg-surface py-24 md:py-32"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-mono text-sm uppercase tracking-wider text-amber-500">
            Journey
          </span>
          <h2
            id="experience-heading"
            className="font-display text-4xl font-bold text-text-white md:text-5xl"
          >
            Experience & Education
          </h2>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical line */}
          <svg
            className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 md:block"
            preserveAspectRatio="none"
          >
            <line
              ref={lineRef}
              x1="2"
              y1="0"
              x2="2"
              y2="100%"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="800"
              strokeDashoffset="800"
            />
          </svg>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative grid gap-8 md:grid-cols-2 ${
                  index % 2 === 0 ? '' : 'md:text-right'
                }`}
              >
                {/* Card */}
                <div className={index % 2 === 0 ? 'md:pr-12' : 'md:order-2 md:pl-12'}>
                  <GlassCard className="relative">
                    {/* Icon */}
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                      {exp.type === 'work' ? (
                        <Briefcase className="h-5 w-5 text-amber-500" />
                      ) : (
                        <GraduationCap className="h-5 w-5 text-amber-500" />
                      )}
                    </div>

                    {/* Period */}
                    <span className="mb-2 inline-block font-mono text-sm text-amber-400">
                      {exp.period}
                    </span>

                    {/* Title & Company */}
                    <h3 className="mb-1 font-display text-xl font-bold text-text-white">
                      {exp.title}
                    </h3>
                    <p className="mb-3 text-text-muted">
                      {exp.company}
                      {exp.location && ` · ${exp.location}`}
                    </p>

                    {/* Description */}
                    <p className="mb-4 text-sm leading-relaxed text-text-muted">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    {exp.highlights && (
                      <ul className="space-y-1">
                        {exp.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-sm text-text-muted"
                          >
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-amber-500" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                  </GlassCard>
                </div>

                {/* Empty space for alternating layout */}
                <div className={index % 2 === 0 ? 'md:order-2' : ''} />

                {/* Center dot */}
                <div className="absolute left-1/2 top-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-amber-500 bg-bg-base md:block">
                  <span className="absolute inset-1 animate-ping rounded-full bg-amber-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
