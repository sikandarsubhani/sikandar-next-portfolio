'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { projects } from '@/data/projects'

interface ProjectCardProps {
  project: (typeof projects)[0]
  index: number
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const isFeatured = project.featured

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={isFeatured ? 'md:row-span-2' : ''}
    >
      <GlassCard className="group flex h-full flex-col">
        {/* Category badge */}
        <span className="mb-3 inline-block w-fit rounded-full bg-amber-500/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-amber-400">
          {project.category}
        </span>

        {/* Title */}
        <h3 className="mb-2 font-display text-xl font-bold text-text-white transition-colors group-hover:text-amber-400">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mb-4 flex-grow text-sm leading-relaxed text-text-muted">
          {project.description}
        </p>

        {/* Featured terminal animation for apifreaks */}
        {isFeatured && (
          <div className="mb-4 overflow-hidden rounded-lg border border-border-default bg-bg-base p-4 font-mono text-sm">
            <div className="mb-2 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/60" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <span className="h-3 w-3 rounded-full bg-green-500/60" />
            </div>
            <div className="space-y-1 text-text-muted">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-green-400">$</span> curl api.apifreaks.com/v1/ip
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="text-amber-400"
              >
                {'{"ip": "192.168.1.1", "status": 200}'}
              </motion.div>
            </div>
          </div>
        )}

        {/* Tech stack */}
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border-default px-2 py-0.5 text-xs text-text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        {project.links && (
          <div className="flex gap-3">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-amber-500"
              >
                <ExternalLink size={14} />
                Live
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-amber-500"
              >
                <Github size={14} />
                Code
              </a>
            )}
          </div>
        )}
      </GlassCard>
    </motion.div>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-bg-base py-24 md:py-32"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="mb-4 inline-block font-mono text-sm uppercase tracking-wider text-amber-500">
            Portfolio
          </span>
          <h2
            id="projects-heading"
            className="font-display text-4xl font-bold text-text-white md:text-5xl"
          >
            Featured Work
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            A collection of projects that showcase my skills in building modern web applications.
          </p>
        </motion.div>

        {/* Projects grid - masonry style */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
