'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface SkillPillProps {
  name: string
  className?: string
  delay?: number
}

export function SkillPill({ name, className, delay = 0 }: SkillPillProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.05 }}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border-default bg-bg-elevated px-3 py-1.5 text-sm font-medium text-text-white transition-all duration-300',
        'hover:border-amber-500/30 hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]',
        className
      )}
    >
      {name}
    </motion.span>
  )
}
