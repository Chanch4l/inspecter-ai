'use client'

import { useRef } from 'react'

/* ── MARQUEE ── */
export function Marquee() {
  const items = ['Construction Progress', 'Safety Audits', 'Structural Inspections', 'Punch Lists', 'Forensic Reports', 'Real Estate', 'Facilities Management', 'Compliance', 'AI Reports', 'Offline Capture', 'BIM Integration']
  const doubled = [...items, ...items]

  return (
    <div style={{ borderTop: '1px solid var(--div)', borderBottom: '1px solid var(--div)', background: 'var(--bg2)', overflow: 'hidden', padding: '0.9rem 0', position: 'relative', zIndex: 2 }}>
      <div style={{ display: 'flex', gap: '3rem', animation: 'marquee 28s linear infinite', width: 'max-content' }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--txt)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.4rem', color: 'var(--lime)' }}>◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── PAIN POINTS ── */
const painData = [
  { num: '01', icon: 'ico-doc', title: 'Excessive Manual Overhead', desc: 'Engineers spend hours converting site photos and notes into formal reports — creating dangerous backlogs and delaying critical decisions on active projects.' },
  { num: '02', icon: 'ico-alert', title: 'Human Error & Inconsistency', desc: 'Manual transcriptions miss context, omit critical details, mis-record observations — leading to ambiguous, disputed, or legally vulnerable documentation.' },
  { num: '03', icon: 'ico-shuffle', title: 'No Standardized Workflows', desc: 'Every inspector documents differently, creating inconsistent quality, missing data, and near-impossible audits across projects, teams, and geographies.' },
  { num: '04', icon: 'ico-clock', title: 'Slow Feedback Cycles', desc: 'By the time compiled reports reach stakeholders, weeks may have passed — making corrections costly, impractical, or legally problematic.' },
  { num: '05', icon: 'ico-search', title: 'Poor Traceability', desc: 'Scattered data never ties observations, photos, timestamps, and context together — making verification or dispute resolution nearly impossible.' },
  { num: '06', icon: 'ico-wifi', title: 'Offline Failures', desc: 'Many job sites lack reliable internet. Traditional cloud-first tools become cumbersome or completely fail when inspectors need them most — in the field.' },
  { num: '07', icon: 'ico-users', title: 'Disconnected Collaboration', desc: 'Reports assembled and shared manually — complicating version control, comments, and team coordination across inspectors, PMs, and subcontractors.' },
]

export function PainPoints() {
  return (
    <section id="pain" style={{ background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: 'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,5rem)' }}>
        <div className="rv" style={{ maxWidth: 600, marginBottom: 0 }}>
          <Eyebrow>The Problem</Eyebrow>
          <h2 style={{ fontFamily: "'Inter', Semibold", fontSize: 'clamp(2.5rem,4.5vw,4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.0, marginBottom: '1.5rem' }}>
            Where inspections{' '}
            <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--lime)' }}>break down</em>
          </h2>
          <p>Traditional inspection tools are slow, siloed, and miss what matters. We built Inspecter AI to solve exactly this. </p> 
        </div>
        <div style={{ marginTop: '4rem' }}>
          {painData.map((item, i) => (
            <PainItem key={i} item={item} delay={i % 3 === 1 ? 'd1' : i % 3 === 2 ? 'd2' : ''} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PainItem({ item, delay }: { item: typeof painData[0]; delay: string }) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} className={`rv ${delay} card-row pain-grid`} style={{
      padding: '2.25rem 2rem',
      borderTop: '1px solid var(--div)',
      position: 'relative', cursor: 'default',
    }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        const num = el.querySelector('.pain-num') as HTMLElement
        if (num) num.style.color = 'var(--lime)'
        const ico = el.querySelector('.pain-ico') as HTMLElement
        if (ico) { ico.style.borderColor = 'var(--lime)'; ico.style.background = 'var(--lime-dim)' }
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        const num = el.querySelector('.pain-num') as HTMLElement
        if (num) num.style.color = 'var(--txt3)'
        const ico = el.querySelector('.pain-ico') as HTMLElement
        if (ico) { ico.style.borderColor = 'var(--div2)'; ico.style.background = '' }
      }}
    >
      <div className="pain-num pain-col-num" style={{ fontFamily: "'Inter', Semibold", fontSize: '3.5rem', fontWeight: 700, color: 'var(--txt3)', lineHeight: 1, transition: 'color 0.3s', userSelect: 'none' }}>{item.num}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="pain-ico" style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--div2)', display: 'grid', placeItems: 'center', flexShrink: 0, transition: 'border-color 0.3s, background 0.3s' }}>
          <svg style={{ width: 18, height: 18, stroke: 'var(--txt2)', strokeWidth: 1.5, fill: 'none' }}><use href={`#${item.icon}`} /></svg>
        </div>
        <div style={{ fontFamily: "'Inter', Semibold", fontSize: '1.45rem', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{item.title}</div>
      </div>
      <div className="pain-col-desc" style={{ fontSize: '0.88rem', color: 'var(--txt2)', lineHeight: 1.75, fontWeight: 300, paddingTop: '0.15rem' }}>{item.desc}</div>
    </div>
  )
}

/* ── STATS ── */
const statsData = [
  { val: '10×', label: 'Faster Reporting' },
  { val: '98%', label: 'Documentation Accuracy' },
  { val: '∞', label: 'Offline Capability' },
  { val: '7+', label: 'Industry Use Cases' },
]

export function Stats() {
  return (
    <div style={{ background: 'var(--bg2)', borderTop: '1px solid var(--div)', borderBottom: '1px solid var(--div)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '3rem clamp(1.5rem,5vw,5rem)', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
        {statsData.map((s, i) => (
          <div key={i} className={`rv ${['', 'd1', 'd2', 'd3'][i]}`} style={{
            textAlign: 'center', padding: '1.5rem 1rem',
            position: 'relative', transition: 'background 0.3s',
            borderRight: i < 3 ? '1px solid var(--div)' : undefined,
          }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--lime-dim)')}
            onMouseLeave={e => (e.currentTarget.style.background = '')}
          >
            <span style={{
              fontFamily: "'Montserrat', Semibold",
              fontSize: '3.75rem', fontWeight: 700, lineHeight: 1,
              letterSpacing: '-0.04em', display: 'block', marginBottom: '0.4rem',
              background: 'linear-gradient(135deg, var(--lime), var(--coral))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>{s.val}</span>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.67rem', letterSpacing: '0.1em', color: 'var(--txt2)', textTransform: 'uppercase' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── SHARED EYEBROW ── */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase',
        color: 'var(--lime)',
        background: 'var(--lime-dim)',
        border: '1px solid rgba(255,111,29,0.25)',
        borderRadius: '999px',
        padding: '0.35rem 0.9rem',
        display: 'inline-block',
      }}>
        {children}
      </span>
    </div>
  )
}
