'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import type { Post } from '@/lib/mdx'

interface BlogListProps {
  posts: Post[]
}

export function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-text-muted">No posts yet. Check back soon!</p>
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-bg-base py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-amber-500"
          >
            <ArrowLeft size={16} />
            Back home
          </Link>
          <h1 className="font-display text-4xl font-bold text-text-white md:text-5xl">
            Blog
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            Thoughts, tutorials, and insights on web development and technology.
          </p>
        </motion.div>

        {/* Posts grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <GlassCard className="group flex h-full flex-col">
                  {/* Tags */}
                  <div className="mb-3 flex flex-wrap gap-2">
                    {post.frontmatter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h2 className="mb-2 font-display text-xl font-bold text-text-white transition-colors group-hover:text-amber-400">
                    {post.frontmatter.title}
                  </h2>

                  {/* Description */}
                  <p className="mb-4 flex-grow text-sm leading-relaxed text-text-muted">
                    {post.frontmatter.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(post.frontmatter.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.frontmatter.readTime}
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
