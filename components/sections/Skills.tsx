'use client'

import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { SkillPill } from '@/components/ui/SkillPill'
import { skillCategories, allSkills } from '@/data/skills'

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-bg-surface py-24 md:py-32"
      aria-labelledby="skills-heading"
    >
      {/* Brutalist watermark */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 font-display text-[20vw] font-black uppercase leading-none text-amber-500/[0.02]">
        SKILLS
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block font-mono text-sm uppercase tracking-wider text-amber-500">
            Tech Stack
          </span>
          <h2
            id="skills-heading"
            className="font-display text-4xl font-bold text-text-white md:text-5xl"
          >
            Tools of the Trade
          </h2>
        </motion.div>

        {/* Marquee */}
        <div className="mb-12 overflow-hidden">
          <div className="flex animate-marquee gap-8 whitespace-nowrap">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="font-mono text-lg text-text-muted/30"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Skill cards grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <GlassCard className="h-full">
                <h3 className="mb-4 font-display text-lg font-semibold text-amber-400">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillPill
                      key={skill}
                      name={skill}
                      delay={skillIndex * 0.05}
                    />
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
