'use client'

import { useState } from 'react'
import ScheduleDemoModal from './ScheduleDemoModal'

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <>
    <section id="hero" style={{
      minHeight: '100vh', padding: '10px 0 0',
      display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 50% 60% at 5% 60%, rgba(200,255,71,.06), transparent 65%),
          radial-gradient(ellipse 40% 50% at 90% 20%, rgba(255,99,71,.05), transparent 65%)`,
      }} />
      {/* Diagonal accent */}
      <div style={{
        position: 'absolute', top: 0, right: '18%', bottom: 0,
        width: 1, background: 'var(--div)', pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute', top: '30%', left: -3,
          width: 7, height: 7, borderRadius: '50%',
          background: 'var(--lime)', boxShadow: '0 0 16px var(--lime)',
          animation: 'diagPulse 3s infinite',
        }} />
      </div>

      <div className="hero-grid" style={{
        flex: 1,
        maxWidth: 1400, margin: '0 auto', width: '100%',
        padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,5vw,5rem)',
        alignItems: 'center', position: 'relative', zIndex: 2,
      }}>
        {/* Left */}
        <div>
          <div className="h-label" style={{ marginBottom: '1rem' }}>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--lime)',
              background: 'var(--lime-dim)',
              border: '1px solid rgba(255,111,29,0.25)',
              borderRadius: '999px',
              padding: '0.35rem 0.9rem',
              display: 'inline-block',
            }}>
              AI-Powered Inspection Platform
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Inter', Semibold",
            fontSize: 'clamp(2.8rem, 8vw, 90px)',
            fontWeight: 700, lineHeight: 1.08,
            letterSpacing: '-0.03em', marginBottom: '1rem',
          }}>
            {['Inspect', 'Everything.', 'Miss Nothing.'].map((line, i) => (
              <span key={i} style={{ overflow: 'hidden', display: 'block' }}>
                <span className="rw" style={{ transitionDelay: `${[0.05, 0.2, 0.36][i]}s` }}>
                  {i === 2 ? <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--lime)' }}>{line}</em> : line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-desc" style={{
            fontSize: '1.05rem', fontWeight: 300,
            color: 'var(--txt2)', lineHeight: 1.85,
            maxWidth: 480, marginBottom: '1rem',
          }}>
            Inspecter AI delivers real-time, intelligent analysis across any domain — code, infrastructure, documents, or processes — surfacing critical insights before they become costly problems.
          </p>

          <div className="hero-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <button
              onClick={() => setModalOpen(true)}
              style={{
                background: 'var(--lime)', color: '#0C0906',
                fontFamily: "'Instrument Sans', sans-serif",
                fontWeight: 600, fontSize: '1rem',
                padding: '0.85rem 2rem',
                borderRadius: '999px', border: 'none',
                transition: 'filter 0.2s', cursor: 'pointer',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.filter = 'brightness(0.88)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.filter = '' }}
            >
              Schedule Demo
            </button>
            <button style={{
              background: 'transparent', color: 'var(--lime)',
              fontFamily: "'Instrument Sans', sans-serif",
              fontWeight: 600, fontSize: '1rem',
              padding: '0.85rem 2rem',
              borderRadius: '999px',
              border: '2px solid var(--lime)',
              transition: 'background 0.2s, color 0.2s',
            }}
              onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = 'var(--lime-dim)' }}
              onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = 'transparent' }}
              onClick={() => setVideoOpen(true)}
            >Watch Demo</button>
          </div>

          <div className="hero-trust" style={{
            display: 'flex', alignItems: 'center', gap: '1.25rem',
            marginTop: '4rem', paddingTop: '2rem',
            borderTop: '1px solid var(--div)',
          }}>
            {/* <div style={{ display: 'flex' }}>
              {[['KA', '#C8FF47', '#0C0906'], ['MB', '#FF6347', '#fff'], ['SR', '#D4A853', '#0C0906'], ['JL', '#6B9EFF', '#fff']].map(([init, bg, fg], i) => (
                <div key={i} style={{
                  width: 30, height: 30, borderRadius: '50%',
                  border: '2px solid var(--bg)', marginLeft: i === 0 ? 0 : -7,
                  fontSize: '0.65rem', fontWeight: 600,
                  display: 'grid', placeItems: 'center',
                  background: bg, color: fg,
                }}>{init}</div>
              ))}
            </div> */}
            {/* <div style={{ fontSize: '0.78rem', color: 'var(--txt2)', lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--txt)', display: 'block', fontSize: '0.82rem' }}>500+ inspection teams</strong>
              already generating reports 10× faster
            </div> */}
          </div>
        </div>

        {/* Right — Report Card */}
        <div className="hero-right hero-right-col" style={{ marginTop: '-5rem' }}>

          <div style={{
            background: 'linear-gradient(145deg, var(--bg3), var(--bg2))',
            border: '1px solid var(--div2)', borderRadius: 28,
            overflow: 'hidden', boxShadow: 'var(--shadow)',
            position: 'relative',
          }}
            onMouseMove={e => {
              const el = e.currentTarget as HTMLElement
              const r = el.getBoundingClientRect()
              const x = (e.clientX - r.left) / r.width - 0.5
              const y = (e.clientY - r.top) / r.height - 0.5
              el.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`
              el.style.transition = 'transform 0.1s'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.transform = ''
              el.style.transition = 'transform 0.5s cubic-bezier(.22,1,.36,1)'
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, var(--lime) 40%, var(--coral) 70%, transparent)', opacity: 0.5 }} />
            {/* Header */}
            <div style={{ padding: '1.4rem 1.75rem', borderBottom: '1px solid var(--div)', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--lime-dim)', border: '1px solid rgba(200,255,71,.2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <svg style={{ width: 16, height: 16, stroke: 'var(--lime)', strokeWidth: 1.5, fill: 'none' }}><use href="#ico-doc" /></svg>
              </div>
              <div>
                <small style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'var(--txt2)', letterSpacing: '0.12em', display: 'block', marginBottom: 2 }}>SITE REPORT · #SR-2024-084</small>
                <strong style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--txt)' }}>Structural Inspection</strong>
              </div>
              <div style={{ marginLeft: 'auto', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', padding: '0.5rem 0.65rem', borderRadius: 999, background: 'rgba(200,255,71,.1)', color: 'var(--lime)', border: '1px solid rgba(200,255,71,.22)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--lime)', animation: 'livepulse 1.8s infinite', display: 'block' }} />
                Live
              </div>
            </div>
            {/* Body */}
            <div style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[['Voice → Text', '100%', 100], ['Defect Detection', '87%', 87], ['Report Assembly', '63%', 63]].map(([label, pct, w], i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: '1rem', color: 'var(--txt)' }}>
                    <span>{label}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--lime)' }}>{pct}</span>
                  </div>
                  <div style={{ height: 3, background: 'var(--bg4)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg, var(--lime), var(--coral))', width: 0, animationDelay: `${i * 0.18}s`, animation: `pfill 1.5s cubic-bezier(.4,0,.2,1) forwards`, ['--w' as string]: `${w}%` }} />
                  </div>
                </div>
              ))}
              <div style={{ height: 1, background: 'var(--div)', margin: '0 -1.75rem' }} />
              <div style={{ background: 'var(--lime-dim)', border: '1px solid rgba(200,255,71,.15)', borderRadius: 14, padding: '1rem 1.1rem' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', letterSpacing: '0.14em', color: 'var(--lime)', marginBottom: '0.45rem', display: 'block' }}>AI RECOMMENDATION</span>
                <div style={{ fontSize: '0.78rem', color: 'var(--txt)', lineHeight: 1.6, fontWeight: 300 }}>Hairline crack at C-4 detected — HIGH priority. Moisture ingress at NE corner — MEDIUM. Engage structural engineer within 5 days.</div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {['14 photos', 'Voice notes', 'GPS tagged', '2 flags'].map((c, i) => (
                  <span key={i} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', padding: '0.2rem 0.6rem', borderRadius: 6, background: 'var(--bg4)', color: 'var(--txt)', border: '1px solid var(--div2)' }}>{c}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    {modalOpen && (
      <ScheduleDemoModal plan={null} onClose={() => setModalOpen(false)} />
    )}

    {videoOpen && (
      <div
        onClick={() => setVideoOpen(false)}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <div onClick={e => e.stopPropagation()} style={{ position: 'relative', width: '90vw', maxWidth: 960, aspectRatio: '16/9' }}>
          <button
            onClick={() => setVideoOpen(false)}
            style={{ position: 'absolute', top: -40, right: 0, background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer', lineHeight: 1 }}
          >✕</button>
          <iframe
            src="https://player.vimeo.com/video/1179523195?autoplay=1"
            style={{ width: '100%', height: '100%', border: 'none', borderRadius: 8 }}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    )}
    </>
  )
}

function FloatingTag({ children, style, icon }: { children: React.ReactNode; style: React.CSSProperties; icon: string }) {
  return (
    <div style={{
      position: 'absolute', background: 'var(--bg3)',
      border: '1px solid var(--div2)', borderRadius: 12,
      padding: '0.65rem 1rem', fontSize: '0.76rem', fontWeight: 500,
      display: 'flex', alignItems: 'center', gap: '0.5rem',
      backdropFilter: 'blur(12px)', boxShadow: 'var(--shadow)',
      whiteSpace: 'nowrap', ...style,
    }}>
      <div style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--lime-dim)', border: '1px solid rgba(200,255,71,.2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
        <svg style={{ width: 12, height: 12, stroke: 'var(--lime)', strokeWidth: 2, fill: 'none' }}><use href={`#${icon}`} /></svg>
      </div>
      {children}
    </div>
  )
}
