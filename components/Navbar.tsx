'use client'

import { useEffect, useState } from 'react'

export default function Navbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  const toggleTheme = (t: 'dark' | 'light') => {
    setTheme(t)
    document.documentElement.setAttribute('data-theme', t)
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '68px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 clamp(1.5rem, 5vw, 5rem)',
      borderBottom: '1px solid var(--div)',
      backdropFilter: 'blur(20px) saturate(140%)',
      background: theme === 'dark' ? 'rgba(12,9,6,0.8)' : 'rgba(250,247,242,0.85)',
      transition: 'background var(--tr)',
    }}>
      <a href="/" style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '1.45rem', fontWeight: 600,
        letterSpacing: '0.01em',
        display: 'flex', alignItems: 'center', gap: '0.6rem',
      }}>
        <img src="/logo-dark-icon.svg" alt="Inspecter AI" className="nav-logo-dark" style={{ height: 30, width: 'auto' }} />
        <img src="/logo-light-icon.svg" alt="Inspecter AI" className="nav-logo-light" style={{ height: 30, width: 'auto' }} />
        Inspecter AI
      </a>

      <div style={{
        position: 'absolute', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: '2.5rem',
      }} className="nav-links-hide">
        {['#pain', '#features', '#usecases', '#process', '#roadmap'].map((href, i) => (
          <a key={i} href={href} style={{
            fontSize: '0.82rem', fontWeight: 400, letterSpacing: '0.02em',
            color: 'var(--txt2)', position: 'relative', paddingBottom: '2px',
            transition: 'color var(--tf)',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--txt)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt2)')}
          >
            {['Problems', 'Features', 'Use Cases', 'Process', 'Roadmap'][i]}
          </a>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          background: 'var(--bg3)', border: '1px solid var(--div2)',
          borderRadius: '999px', padding: '3px',
        }}>
          {(['dark', 'light'] as const).map(t => (
            <button key={t} onClick={() => toggleTheme(t)} style={{
              width: 40, height: 30, borderRadius: '999px', border: 'none',
              background: theme === t ? 'var(--lime)' : 'transparent',
              color: theme === t ? '#0C0906' : 'var(--txt2)',
              fontSize: '0.8rem', display: 'grid', placeItems: 'center',
              transition: 'background 0.2s, color 0.2s',
            }}>
              {t === 'dark' ? '🌙' : '☀️'}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export function PillBtn({ children, large }: { children: React.ReactNode; large?: boolean }) {
  return (
    <button style={{
      background: 'var(--lime)', color: '#0C0906',
      fontFamily: "'Instrument Sans', sans-Semibold",
      fontWeight: 600, fontSize: large ? '1rem' : '0.82rem',
      padding: large ? '0.85rem 2rem' : '0.55rem 1.3rem',
      borderRadius: '999px', border: 'none',
      position: 'relative', overflow: 'hidden',
      transition: 'filter 0.2s, background 0.2s',
    }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.filter = 'brightness(0.88)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.filter = '' }}
    >
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </button>
  )
}
