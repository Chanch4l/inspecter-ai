'use client'

import { Eyebrow } from './Sections1'

const featRows = [
  {
    num: '01 — CAPTURE', icon: 'ico-camera',
    title: 'Smart Capture Hub',
    desc: 'Upload photos, videos, or voice notes directly from mobile or tablet on-site. The Hub automatically tags metadata — timestamp, location, user, project — for complete field context.',
    visual: 'stat', stat: '10×', statSub: 'FASTER THAN MANUAL CAPTURE',
    list: ['Auto-tagged with GPS & timestamp', 'Works on any mobile or tablet device', 'Supports photo, video, and voice'],
    flip: false,
  },
  {
    num: '02 — INTELLIGENCE', icon: 'ico-cpu',
    title: 'Multimodal AI Processing',
    desc: 'Voice-to-text transcription, computer-vision defect detection — cracks, misalignments, moisture stains, PPE violations — and automatic classification by observation category.',
    visual: 'bars',
    bars: [['Voice → Text', 100], ['Defect AI', 87], ['Classification', 94], ['Accuracy', 98]],
    flip: true,
  },
  {
    num: '03 — GENERATION', icon: 'ico-zap',
    title: 'One-Click Report Assembly',
    desc: 'Combine all entries, annotations, media, and AI summaries into a polished, professional report in seconds. Choose from customizable templates — Safety Audit, Structural, Punch List, Forensic.',
    visual: 'stat', stat: '4min', statSub: 'AVERAGE REPORT GENERATION TIME',
    list: ['PDF & Word export formats', 'Branded letterhead support', 'Instant shareable link'],
    flip: false,
  },
  {
    num: '04 — COLLABORATION', icon: 'ico-users',
    title: 'Real-Time Multi-User Collaboration',
    desc: 'Inspecters, PMs, safety officers, and subcontractors all accessing, annotating, and resolving simultaneously. Issue tracking with priority, status, and assignment built in.',
    visual: 'list',
    list: ['Live annotation on shared photos', 'Issue tracking with priority flags', 'Full versioning and audit log', 'Role-based access controls', 'Encrypted, enterprise-grade storage'],
    flip: true,
  },
]

export default function Features() {
  return (
    <section id="features" style={{ background: 'var(--bg3)', padding: 'clamp(5rem,10vw,9rem) 0' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 clamp(1.5rem,5vw,5rem)' }}>
        <div className="rv" style={{ maxWidth: 600, marginBottom: '4rem' }}>
          <Eyebrow>Core Platform</Eyebrow>
          <h2 style={{ fontFamily: "'Inter', Semibold", fontSize: 'clamp(2.5rem,4.5vw,4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.0, marginBottom: '1.5rem' }}>
            Everything in one <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--lime)' }}>intelligent</em> platform
          </h2>
          <p style={{ fontSize: '0.95rem', fontWeight: 300, color: 'var(--txt2)', lineHeight: 1.85 }}>Enterprise-ready suite for construction documentation, review, and collaboration.</p>
        </div>
      </div>
      <div>
        {featRows.map((row, i) => (
          <FeatRow key={i} row={row} />
        ))}
      </div>
    </section>
  )
}

function FeatRow({ row }: { row: typeof featRows[0] }) {
  const content = (
    <div className="rv feat-pad" style={{
      padding: '3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center',
      position: 'relative', flex: 1, transition: 'background 0.3s',
      borderRight: !row.flip ? '1px solid var(--div)' : undefined,
      borderLeft: row.flip ? '1px solid var(--div)' : undefined,
    }}>
      <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.78rem', color: 'var(--txt2)', letterSpacing: '0.14em', marginBottom: '1.25rem', display: 'block' }}>{row.num}</span>
      <div style={{ width: 48, height: 48, border: '1px solid var(--div2)', borderRadius: 14, display: 'grid', placeItems: 'center', marginBottom: '1.5rem', transition: 'border-color 0.3s, background 0.3s' }}>
        <svg style={{ width: 22, height: 22, stroke: 'var(--txt2)', strokeWidth: 1.5, fill: 'none' }}><use href={`#${row.icon}`} /></svg>
      </div>
      <h3 style={{ fontFamily: "'Inter', Semibold", fontSize: '1.8rem', fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '0.85rem' }}>{row.title}</h3>
      <p style={{ fontSize: '0.88rem', color: 'var(--txt2)', lineHeight: 1.8, fontWeight: 300 }}>{row.desc}</p>
    </div>
  )

  const visual = (
    <div className="feat-pad" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--bg2)', flex: 1, position: 'relative', overflow: 'hidden', transition: 'background var(--tr)' }}>
      <div style={{ position: 'absolute', bottom: -80, right: -80, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, var(--lime-dim), transparent 70%)', opacity: 0.5 }} />
      {row.visual === 'stat' && (
        <>
          <div style={{ fontFamily: "'Inter', Semibold", fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1, background: 'linear-gradient(135deg, var(--lime), var(--coral))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '0.25rem' }}>{row.stat}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--txt2)', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.08em', marginBottom: '2rem' }}>{row.statSub}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {(row.list || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.82rem', color: 'var(--txt2)', padding: '0.6rem 0.85rem', borderRadius: 10, border: '1px solid transparent', transition: 'all 0.2s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--div2)'; el.style.background = 'var(--bg3)'; el.style.color = 'var(--txt)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = ''; el.style.background = ''; el.style.color = 'var(--txt2)' }}
              >
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--lime)', flexShrink: 0, display: 'block' }} />
                {item}
              </div>
            ))}
          </div>
        </>
      )}
      {row.visual === 'bars' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {(row.bars || []).map(([name, w], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--txt2)', width: 100, flexShrink: 0 }}>{name}</span>
              <div style={{ flex: 1, height: 3, background: 'var(--bg4)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--lime), var(--coral))', borderRadius: 3, width: `${w}%` }} />
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: 'var(--lime)', width: 32, textAlign: 'right' }}>{w}%</span>
            </div>
          ))}
        </div>
      )}
      {row.visual === 'list' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {(row.list || []).map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.82rem', color: 'var(--txt2)', padding: '0.6rem 0.85rem', borderRadius: 10, border: '1px solid transparent', transition: 'all 0.2s' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--div2)'; el.style.background = 'var(--bg3)'; el.style.color = 'var(--txt)' }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = ''; el.style.background = ''; el.style.color = 'var(--txt2)' }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--lime)', flexShrink: 0, display: 'block' }} />
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="feat-row"
      onMouseEnter={e => {
        const cont = (e.currentTarget as HTMLElement).querySelector('[data-content]') as HTMLElement
        if (cont) cont.style.background = 'var(--lime-dim)'
      }}
      onMouseLeave={e => {
        const cont = (e.currentTarget as HTMLElement).querySelector('[data-content]') as HTMLElement
        if (cont) cont.style.background = ''
      }}
    >
      {row.flip ? <>{visual}{React.cloneElement(content as React.ReactElement, { 'data-content': true })}</> : <>{React.cloneElement(content as React.ReactElement, { 'data-content': true })}{visual}</>}
    </div>
  )
}

// Need React for cloneElement
import React from 'react'
