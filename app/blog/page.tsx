import { Metadata } from 'next'
import { getAllPosts } from '@/lib/mdx'
import { BlogList } from '@/components/blog/BlogList'

export const metadata: Metadata = {
  title: 'Blog | Sikandar Subhani',
  description: 'Thoughts, tutorials, and insights on web development and technology.',
}

export default function BlogPage() {
  const posts = getAllPosts()
  
  return <BlogList posts={posts} />
}
