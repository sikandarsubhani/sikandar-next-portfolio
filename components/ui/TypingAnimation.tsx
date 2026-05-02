'use client'

import { useState, useEffect, useCallback } from 'react'

const roles = [
  'Full-Stack Developer',
  'React Specialist',
  'API Architect',
  'UI/UX Enthusiast',
  'Problem Solver',
]

export function useTypingAnimation(speed = 100, deleteSpeed = 50, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const tick = useCallback(() => {
    const currentRole = roles[roleIndex]

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
        return speed
      } else {
        return pauseDuration
      }
    } else {
      if (displayText.length > 0) {
        setDisplayText(displayText.substring(0, displayText.length - 1))
        return deleteSpeed
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
        return speed
      }
    }
  }, [displayText, isDeleting, roleIndex, speed, deleteSpeed, pauseDuration])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    if (prefersReducedMotion) {
      setDisplayText(roles[0])
      return
    }

    let timeoutId: NodeJS.Timeout

    const animate = () => {
      const delay = tick()
      if (displayText === roles[roleIndex] && !isDeleting) {
        timeoutId = setTimeout(() => {
          setIsDeleting(true)
        }, delay)
      } else {
        timeoutId = setTimeout(animate, delay)
      }
    }

    animate()

    return () => clearTimeout(timeoutId)
  }, [tick, displayText, roleIndex, isDeleting])

  return displayText
}

interface TypingAnimationProps {
  className?: string
}

export function TypingAnimation({ className }: TypingAnimationProps) {
  const text = useTypingAnimation()

  return (
    <span className={className}>
      {text}
      <span className="animate-pulse text-amber-500">|</span>
    </span>
  )
}
