'use client'

import { useEffect, useRef } from 'react'

export default function ClientEffects() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Hero load reveal
    document.body.classList.add('ld')

    // Scroll progress
    const onScroll = () => {
      if (progressRef.current) {
        const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100
        progressRef.current.style.width = Math.min(pct, 100) + '%'
      }
    }
    window.addEventListener('scroll', onScroll)

    // Scroll reveal
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('vs'); observer.unobserve(e.target) }
      })
    }, { threshold: 0.08 })
    document.querySelectorAll('.rv').forEach(el => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return <div id="scroll-progress" ref={progressRef} />
}
