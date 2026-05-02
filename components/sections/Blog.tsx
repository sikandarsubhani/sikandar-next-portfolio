'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'

// Placeholder blog posts
const blogPosts = [
  {
    slug: 'building-scalable-apis',
    title: 'Building Scalable APIs with Node.js and TypeScript',
    description: 'Learn how to architect robust, type-safe APIs that can handle millions of requests.',
    date: '2025-01-15',
    readTime: '8 min read',
    tags: ['Node.js', 'TypeScript', 'API'],
  },
  {
    slug: 'react-performance-optimization',
    title: 'React Performance Optimization Techniques',
    description: 'Practical tips and patterns for building blazing-fast React applications.',
    date: '2025-01-10',
    readTime: '12 min read',
    tags: ['React', 'Performance', 'Frontend'],
  },
  {
    slug: 'ai-in-web-development',
    title: 'Integrating AI into Modern Web Applications',
    description: 'A practical guide to adding AI-powered features to your web projects.',
    date: '2025-01-05',
    readTime: '10 min read',
    tags: ['AI', 'LangChain', 'OpenAI'],
  },
]

const filterTags = ['All', 'React', 'Node.js', 'TypeScript', 'AI']

export function BlogSection() {
  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-bg-base py-24 md:py-32"
      aria-labelledby="blog-heading"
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
            Blog
          </span>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2
                id="blog-heading"
                className="font-display text-4xl font-bold text-text-white md:text-5xl"
              >
                Latest Articles
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-text-muted">
                Thoughts, tutorials, and insights on web development and technology.
              </p>
            </div>
            <Link
              href="/blog"
              className="group flex items-center gap-2 text-amber-500 transition-colors hover:text-amber-400"
            >
              View all articles
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 flex flex-wrap gap-2"
        >
          {filterTags.map((tag, index) => (
            <button
              key={tag}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                index === 0
                  ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                  : 'border-border-default text-text-muted hover:border-amber-500/30 hover:text-text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Blog posts grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <GlassCard className="group flex h-full flex-col">
                  {/* Tags */}
                  <div className="mb-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 font-display text-xl font-bold text-text-white transition-colors group-hover:text-amber-400">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 flex-grow text-sm leading-relaxed text-text-muted">
                    {post.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
