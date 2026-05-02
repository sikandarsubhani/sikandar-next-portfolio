'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Linkedin, Copy } from 'lucide-react'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import type { Post } from '@/lib/mdx'

interface BlogPostProps {
  post: Post
  content: React.ReactNode
}

export function BlogPost({ post, content }: BlogPostProps) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl)
  }

  return (
    <>
      <ScrollProgress />
      <article className="min-h-screen bg-bg-base py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/blog"
              className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-amber-500"
            >
              <ArrowLeft size={16} />
              Back to blog
            </Link>
          </motion.div>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12"
          >
            {/* Tags */}
            <div className="mb-4 flex flex-wrap gap-2">
              {post.frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-text-white md:text-5xl">
              {post.frontmatter.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(post.frontmatter.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {post.frontmatter.readTime}
              </span>
            </div>
          </motion.header>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="prose prose-invert prose-amber max-w-none prose-headings:font-display prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:text-text-muted prose-p:leading-relaxed prose-a:text-amber-400 prose-a:no-underline hover:prose-a:underline prose-strong:text-text-white prose-code:rounded prose-code:bg-bg-elevated prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-amber-400 prose-pre:bg-bg-elevated prose-pre:border prose-pre:border-border-default prose-li:text-text-muted"
          >
            {content}
          </motion.div>

          {/* Share buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 border-t border-border-default pt-8"
          >
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-sm text-text-muted">
                <Share2 size={16} />
                Share
              </span>
              <div className="flex gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.frontmatter.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-text-muted transition-all hover:border-amber-500 hover:text-amber-500"
                  aria-label="Share on Twitter"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-text-muted transition-all hover:border-amber-500 hover:text-amber-500"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <button
                  onClick={handleCopyLink}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-text-muted transition-all hover:border-amber-500 hover:text-amber-500"
                  aria-label="Copy link"
                >
                  <Copy size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </article>
    </>
  )
}
