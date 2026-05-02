'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/GlassCard'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

const contactCards = [
  {
    icon: Mail,
    label: 'Personal Email',
    value: 'sikandarsubhani37@gmail.com',
    href: 'mailto:sikandarsubhani37@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'msikandarsubhani37',
    href: 'https://linkedin.com/in/msikandarsubhani37',
  },
  {
    icon: Mail,
    label: 'Work Email',
    value: 'support@apifreaks.com',
    href: 'mailto:support@apifreaks.com',
  },
]

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('loading')
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      
      if (response.ok) {
        setSubmitStatus('success')
        reset()
        setTimeout(() => setSubmitStatus('idle'), 5000)
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg-surface py-24 md:py-32"
      aria-labelledby="contact-heading"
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
            Get in Touch
          </span>
          <h2
            id="contact-heading"
            className="font-display text-4xl font-bold uppercase tracking-tight md:text-6xl"
          >
            <span className="text-outline">{"LET'S BUILD"}</span>
            <br />
            <span className="text-text-white">SOMETHING TOGETHER</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {contactCards.map((card, index) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('mailto') ? undefined : '_blank'}
                rel={card.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                className="block"
              >
                <GlassCard className="flex items-center gap-4 transition-all hover:border-amber-500/30 hover:bg-bg-elevated">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
                    <card.icon className="h-5 w-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">{card.label}</p>
                    <p className="font-medium text-text-white">{card.value}</p>
                  </div>
                </GlassCard>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <GlassCard>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name field */}
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-text-white">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register('name')}
                    className="w-full rounded-lg border border-border-default bg-bg-base px-4 py-3 text-text-white placeholder-text-muted transition-colors focus:border-amber-500 focus:outline-none"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
                  )}
                </div>

                {/* Email field */}
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-text-white">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    className="w-full rounded-lg border border-border-default bg-bg-base px-4 py-3 text-text-white placeholder-text-muted transition-colors focus:border-amber-500 focus:outline-none"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-text-white">
                    Message
                  </label>
                  <textarea
                    id="message"
                    {...register('message')}
                    rows={5}
                    className="w-full resize-none rounded-lg border border-border-default bg-bg-base px-4 py-3 text-text-white placeholder-text-muted transition-colors focus:border-amber-500 focus:outline-none"
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={submitStatus === 'loading'}
                  className="w-full bg-amber-500 font-semibold text-bg-base hover:bg-amber-400 disabled:opacity-50"
                >
                  {submitStatus === 'loading' ? (
                    'Sending...'
                  ) : submitStatus === 'success' ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Message Sent!
                    </>
                  ) : submitStatus === 'error' ? (
                    <>
                      <AlertCircle className="mr-2 h-4 w-4" />
                      Failed to send
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
