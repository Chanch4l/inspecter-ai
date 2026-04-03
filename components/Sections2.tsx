'use client'

import { useState } from 'react'
import { Eyebrow } from './Sections1'
import ScheduleDemoModal from './ScheduleDemoModal'

/* ══════════════════════════════════
   USE CASES
══════════════════════════════════ */
const ucTabs = [
  { label: 'Construction', icon: 'ico-building' },
  { label: 'Safety Audits', icon: 'ico-shield' },
  { label: 'Structural', icon: 'ico-search' },
  { label: 'Real Estate', icon: 'ico-home' },
  { label: 'Forensic', icon: 'ico-inbox' },
  { label: 'Facilities', icon: 'ico-tool' },
  { label: 'Punch Lists', icon: 'ico-check' },
]

const ucData = [
  {
    title: 'Construction Progress & Quality',
    desc: 'Field teams track daily and weekly progress with photos of completed work, notes on deviations, and safety checks. Turn raw field data into structured, timestamped reports for stakeholders and future audits.',
    points: ['Daily progress logs with photo evidence', 'Deviation tracking with timestamp & GPS', 'Stakeholder-ready PDF in minutes', 'Team coordination across subcontractors'],
    icon: 'ico-building', visTitle: 'Block C — Level 4', visSub: '8 MEMBERS ACTIVE · 2H AGO',
    metrics: [['84%', 'COMPLETION'], ['3', 'OPEN ISSUES'], ['47', 'PHOTOS LOGGED'], ['+2d', 'AHEAD OF SCHEDULE']],
  },
  {
    title: 'Safety & Compliance Audits',
    desc: 'Safety officers capture hazards, PPE violations, and non-conformities. Compile clear, well-documented safety reports — simplifying corrective action and regulatory follow-up.',
    points: ['AI-detected PPE violations from photos', 'Annotated hazard documentation', 'Instant assignment to responsible parties', 'Compliance-ready export formats'],
    icon: 'ico-shield', visTitle: 'Weekly Safety Walkthrough', visSub: 'SAFETY OFFICER · SITE B',
    metrics: [['2', 'CRITICAL FLAGS'], ['100%', 'PPE COMPLIANT'], ['18', 'CHECKPOINTS'], ['0', 'INCIDENTS']],
  },
  {
    title: 'Structural Inspections & Engineering',
    desc: 'Engineers log anomalies — cracks, misalignment, moisture intrusion — with photos, notes, and precise location metadata. Consistent, traceable reports for code compliance and preservation reviews.',
    points: ['AI-assisted crack and defect detection', 'Floor plan geo-tagging of observations', 'Engineering-grade PDF exports', 'Full audit trail for compliance reviews'],
    icon: 'ico-search', visTitle: 'Foundation Assessment', visSub: 'STRUCTURAL ENGINEER · ZONE A-3',
    metrics: [['4', 'ANOMALIES'], ['High', 'PRIORITY'], ['22', 'POINTS LOGGED'], ['✓', 'CODE REVIEW']],
  },
  {
    title: 'Real Estate & Property Inspections',
    desc: 'Home buyers, property managers, and inspectors perform detailed inspections. Professional, uniform reports with photographic evidence and structured observations boost transparency and trust.',
    points: ['Standardized inspection checklists', 'Photo-rich, buyer-friendly reports', 'System-by-system condition tracking', 'Instant PDF sharing with clients'],
    icon: 'ico-home', visTitle: 'Pre-Purchase Inspection', visSub: 'CERTIFIED INSPECTOR · 4BR',
    metrics: [['94', 'ITEMS CHECKED'], ['6', 'FLAGS'], ['38', 'PHOTOS'], ['A−', 'RATING']],
  },
  {
    title: 'Forensic, Damage & Condition Reports',
    desc: 'Post-incident assessments and insurance claims — document conditions with photos, voice-narration, and structured reporting for regulators, insurers, or legal proceedings. Time-stamped and legally defensible.',
    points: ['Time-stamped, legally defensible records', 'Chain-of-custody documentation', 'Regulator and insurer-ready formats', 'Full media and annotation archive'],
    icon: 'ico-inbox', visTitle: 'Post-Incident Assessment', visSub: 'FORENSIC INVESTIGATOR · CLAIM #8821',
    metrics: [['61', 'EVIDENCE PHOTOS'], ['100%', 'GPS TAGGED'], ['Legal', 'EXPORT FORMAT'], ['1hr', 'REPORT TIME']],
  },
  {
    title: 'Facilities Management & Maintenance',
    desc: 'Building owners use regular inspection cycles to track wear, maintenance needs, and safety hazards. Accumulated inspection data provides institutional memory and feeds maintenance scheduling for large portfolios.',
    points: ['Periodic inspection cycle management', 'Asset lifecycle analytics over time', 'Maintenance scheduling integration', 'Multi-site portfolio support'],
    icon: 'ico-tool', visTitle: 'Q1 Facilities Review', visSub: '12-BUILDING PORTFOLIO',
    metrics: [['12', 'SITES'], ['97%', 'COMPLIANCE'], ['14', 'MAINT. JOBS'], ['↓32%', 'REPORT TIME']],
  },
  {
    title: 'Punch Lists & Final Walkdowns',
    desc: 'At project close-out or handover, inspectors walk the site capturing remaining issues, incomplete work, and punch-list items. Inspecter AI generates an organized punch list with photos, descriptions, and assignments — accelerating handoff and reducing liability.',
    points: ['Photo-linked punch items with priority flags', 'Assign items to subs with due dates', 'Track resolution status in real time', 'Export clean handover report instantly'],
    icon: 'ico-check', visTitle: 'Final Walkdown — Block D', visSub: 'CLOSEOUT INSPECTOR · HANDOVER',
    metrics: [['112', 'ITEMS CHECKED'], ['14', 'OPEN ITEMS'], ['8', 'ASSIGNED'], ['2d', 'TO HANDOVER']],
  },
]

export function UseCases() {
  const [active, setActive] = useState(0)
  const uc = ucData[active]

  return (
    <section id="usecases" style={{ background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: 'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,5rem)' }}>
        <div className="rv" style={{ maxWidth: 600, marginBottom: '3.5rem' }}>
          <Eyebrow>Use Cases</Eyebrow>
          <h2 style={{ fontFamily: "'Inter', Semibold", fontSize: 'clamp(2.5rem,4.5vw,4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.0, marginBottom: '1.5rem' }}>
            Built for <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--lime)' }}>every</em> inspection context
          </h2>
          <p style={{ fontSize: '0.95rem', fontWeight: 300, color: 'var(--txt2)', lineHeight: 1.85 }}>Inspecter AI adapts to your industry and workflow.</p>
        </div>
        <div className="rv uc-layout">
          {/* Tabs */}
          <div className="uc-tabs" style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid var(--div)', borderRadius: 16, overflow: 'hidden', position: 'sticky', top: 88 }}>
            {ucTabs.map((tab, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                textAlign: 'left', padding: '1rem 1.25rem',
                border: 'none', borderBottom: i < ucTabs.length - 1 ? '1px solid var(--div)' : 'none',
                background: active === i ? 'var(--bg3)' : 'var(--bg2)',
                color: active === i ? 'var(--txt)' : 'var(--txt2)',
                fontSize: '0.83rem', fontWeight: active === i ? 500 : 400,
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                position: 'relative', transition: 'all 0.22s',
                borderLeft: active === i ? '3px solid var(--lime)' : '3px solid transparent',
              }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, display: 'grid', placeItems: 'center', flexShrink: 0, border: `1px solid ${active === i ? 'rgba(200,255,71,.25)' : 'var(--div)'}`, background: active === i ? 'var(--lime-dim)' : 'transparent', transition: 'all 0.22s' }}>
                  <svg style={{ width: 13, height: 13, stroke: active === i ? 'var(--lime)' : 'var(--txt2)', strokeWidth: 1.5, fill: 'none', transition: 'stroke 0.22s' }}><use href={`#${tab.icon}`} /></svg>
                </div>
                {tab.label}
              </button>
            ))}
          </div>
          {/* Panel */}
          <div key={active} className="uc-panel">
            <div>
              <h3 style={{ fontFamily: "'Inter', Semibold", fontSize: '2.2rem', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '1.1rem' }}>{uc.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--txt2)', lineHeight: 1.85, fontWeight: 300, marginBottom: '2rem' }}>{uc.desc}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {uc.points.map((pt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--txt2)', padding: '0.6rem 0.85rem', borderRadius: 10, border: '1px solid transparent', transition: 'all 0.2s' }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--div2)'; el.style.background = 'var(--bg2)'; el.style.color = 'var(--txt)' }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = ''; el.style.background = ''; el.style.color = 'var(--txt2)' }}
                  >
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--lime-dim)', border: '1px solid rgba(200,255,71,.25)', display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 1 }}>
                      <svg style={{ width: 9, height: 9, stroke: 'var(--lime)', strokeWidth: 2.5, fill: 'none' }}><use href="#ico-check" /></svg>
                    </div>
                    {pt}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--div2)', borderRadius: 24, overflow: 'hidden', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, var(--lime) 50%, transparent)', opacity: 0.5 }} />
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--div)', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--lime-dim)', border: '1px solid rgba(200,255,71,.2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <svg style={{ width: 17, height: 17, stroke: 'var(--lime)', strokeWidth: 1.5, fill: 'none' }}><use href={`#${uc.icon}`} /></svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.1rem' }}>{uc.visTitle}</h4>
                  <small style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.68rem', color: 'var(--txt2)', letterSpacing: '0.06em' }}>{uc.visSub}</small>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--div)' }}>
                {uc.metrics.map(([v, l], i) => (
                  <div key={i} style={{ background: 'var(--bg3)', padding: '1.25rem 1.5rem', transition: 'background 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg4)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg3)')}
                  >
                    <span style={{ fontFamily: "'Inter', Semibold", fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.04em', background: 'linear-gradient(135deg, var(--lime), var(--coral))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'block', lineHeight: 1, marginBottom: '0.3rem' }}>{v}</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.72rem', color: 'var(--txt2)', letterSpacing: '0.08em' }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   PROCESS
══════════════════════════════════ */
const procSteps = [
  { label: 'INITIATE', title: 'Create a Project', desc: 'Set up project metadata — name, location, type, inspection date, and team roles — establishing the foundation for organized, traceable documentation.' },
  { label: 'CAPTURE', title: 'Record On-Site', desc: 'Take photos, record videos, or dictate voice notes as you walk the site. Add annotations to flag defects. Metadata is auto-tagged with GPS and timestamp.' },
  { label: 'PROCESS', title: 'AI-Assisted Analysis', desc: 'Voice-to-text transcription, computer-vision defect detection, and automatic classification by observation type — structural, safety, finish work, M&E.' },
  { label: 'ASSEMBLE', title: 'Template-Based Report', desc: 'Pick or configure a template. AI summarizes and organizes sections — Conditions, Observations, Deficiencies, Recommendations — with all media embedded.' },
  { label: 'REVIEW', title: 'Annotate & Assign', desc: 'Team reviews the draft. Add notes, assign tasks with priority and status — converting passive documentation into active, trackable workflows.' },
  { label: 'EXPORT', title: 'Share & Distribute', desc: 'Export as PDF or Word. Share instantly via link. Optionally sync data to BIM, PM, or maintenance systems.' },
  { label: 'ARCHIVE', title: 'Audit-Ready Storage', desc: 'Full audit trail preserved — who captured what, when; what changed; who resolved what. Searchable forever for future reviews or legal defense.' },
]

const prevContent = [
  { icon: 'ico-doc',     title: 'New Project Setup',    fields: [['PROJECT NAME', 'North Wing Structural — Block C'], ['LOCATION', 'Plot 22A, Sector 5, Phase II'], ['INSPECTION TYPE', 'Structural Assessment'], ['TEAM', '3 Inspecters · 1 PM · 2 Subs']], ai: null },
  { icon: 'ico-camera',  title: 'Capturing On-Site',    fields: [['MEDIA', '14 photos · 2 videos · 3 voice notes'], ['GPS TAGGED', 'All entries geo-referenced to floor plan']], ai: ['ANNOTATION DETECTED', 'User highlighted crack at column C-4. Marked for priority review.'] },
  { icon: 'ico-cpu',     title: 'AI Processing Results',fields: [['VOICE → TEXT', '"Hairline crack running vertically at C-4, approx 60cm. Moisture discolouration visible at NE corner…"']], ai: ['CV DETECTION', 'Crack: high confidence. Moisture staining: medium confidence. PPE: compliant.'] },
  { icon: 'ico-layout',  title: 'Report Assembly',      fields: [['TEMPLATE', 'Structural Inspection — Standard v3']], ai: ['AI SUMMARY', 'Level 3, Block C — 4 structural anomalies identified. Hairline crack at C-4: HIGH. Moisture ingress NE corner: MEDIUM.'] },
  { icon: 'ico-check',   title: 'Review & Assign',      fields: [['TASK 1', 'Crack C-4 → Structural Engineer → Due 5 days · HIGH'], ['TASK 2', 'Moisture NE → Waterproofing Sub → Due 14 days · MED']], ai: ['STATUS', 'Report reviewed by PM. 2 tasks open. 0 unresolved queries.'] },
  { icon: 'ico-shuffle', title: 'Export & Share',       fields: [['FORMAT', 'PDF — 14 pages · Branded letterhead'], ['SHARED WITH', 'Owner · PM · Structural Engineer · 2 Subs']], ai: ['SECURE LINK', 'secure.inspecterai.app/r/sr-084 · Expires 30 days'] },
  { icon: 'ico-shield',  title: 'Archived & Auditable', fields: [['AUDIT LOG', '147 events · 3 contributors · 4 resolutions'], ['INDEXED BY', 'Project, date, type, severity, assignee']], ai: ['COMPLIANCE', 'All entries timestamped, signed, encrypted. Ready for ISO / legal review.'] },
]

export function Process() {
  const [active, setActive] = useState(0)
  const pv = prevContent[active]

  return (
    <section id="process" style={{ background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: 'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,5rem)' }}>
        <div className="rv" style={{ maxWidth: 600, marginBottom: '3.5rem' }}>
          <Eyebrow>How It Works</Eyebrow>
          <h2 style={{ fontFamily: "'Inter', Semibold", fontSize: 'clamp(2.5rem,4.5vw,4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.0 }}>
            Field to final report in <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--lime)' }}>seven steps</em>
          </h2>
        </div>
        <div className="rv proc-layout">
          {/* Steps */}
          <div>
            {procSteps.map((step, i) => (
              <div key={i} onClick={() => setActive(i)} style={{
                display: 'flex', gap: '1.5rem',
                padding: active === i ? '1.75rem 0 1.75rem 0.85rem' : '1.75rem 0',
                borderBottom: '1px solid var(--div)',
                borderLeft: active === i ? '2px solid var(--lime)' : '2px solid transparent',
                cursor: 'pointer', transition: 'all 0.25s',
              }}>
                <div style={{ fontFamily: "'Inter', Semibold", fontSize: '2.5rem', fontWeight: 700, color: active === i ? 'var(--lime)' : 'var(--txt3)', lineHeight: 1, flexShrink: 0, width: 52, transition: 'color 0.25s' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.68rem', color: 'var(--txt2)', letterSpacing: '0.12em', display: 'block', marginBottom: '0.3rem' }}>{step.label}</span>
                  <h3 style={{ fontFamily: "'Inter', Semibold", fontSize: '1.3rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '0.5rem', color: active === i ? 'var(--lime)' : 'var(--txt)', transition: 'color 0.25s' }}>{step.title}</h3>
                  <p className="ps-desc" style={{ fontSize: '0.83rem', color: 'var(--txt2)', lineHeight: 1.75, fontWeight: 300, maxHeight: active === i ? 80 : 0, overflow: 'hidden', opacity: active === i ? 1 : 0, transition: 'max-height 0.4s, opacity 0.3s' }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Preview */}
          <div className="proc-preview" style={{ position: 'sticky', top: 88 }}>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--div2)', borderRadius: 24, overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
              <div className="proc-header" style={{ background: 'var(--bg4)', borderBottom: '1px solid var(--div)', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  {['#FF5F57', '#FFBD2E', '#28CA41'].map((c, i) => <div key={i} style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />)}
                </div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.72rem', color: 'var(--txt2)', letterSpacing: '0.04em', marginLeft: 'auto' }}>inspecterai.app / sr-084</span>
              </div>
              <div key={active} style={{ padding: '1.75rem', animation: 'ppIn 0.4s ease' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--lime-dim)', border: '1px solid rgba(255,111,29,0.2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <svg style={{ width: 13, height: 13, stroke: 'var(--lime)', strokeWidth: 1.8, fill: 'none' }}><use href={`#${pv.icon}`} /></svg>
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 600, letterSpacing: '-0.02em' }}>{pv.title}</span>
                </div>
                {pv.fields.map(([k, v], i) => (
                  <div key={i} className="proc-field" style={{ background: 'var(--bg4)', borderRadius: 10, padding: '0.75rem 0.95rem', border: '1px solid var(--div)', fontSize: '0.82rem', color: 'var(--txt)', marginBottom: '0.55rem', lineHeight: 1.5, fontWeight: 400 }}>
                    <strong style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.65rem', color: 'var(--lime)', letterSpacing: '0.1em', display: 'block', marginBottom: '0.2rem' }}>{k}</strong>
                    {v}
                  </div>
                ))}
                {pv.ai && (
                  <div style={{ background: 'var(--lime-dim)', border: '1px solid rgba(200,255,71,.15)', borderRadius: 10, padding: '0.75rem 0.95rem', fontSize: '0.82rem', color: 'var(--txt)', lineHeight: 1.6, fontWeight: 400 }}>
                    <strong style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.65rem', color: 'var(--lime)', letterSpacing: '0.1em', display: 'block', marginBottom: '0.25rem' }}>{pv.ai[0]}</strong>
                    {pv.ai[1]}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   WHY
══════════════════════════════════ */
const whyData = [
  { n: '1', icon: 'ico-zap', title: 'Speed Without Sacrificing Rigor', desc: 'Hours or days of paperwork reduced to minutes, while preserving full context, evidence, and governance. No trade-offs.' },
  { n: '2', icon: 'ico-layout', title: 'Consistency Across Projects', desc: 'Standardized templates and structured workflows eliminate variability and errors from human-driven note-taking across all teams.' },
  { n: '3', icon: 'ico-camera', title: 'Richer Documentation', desc: 'Photos, metadata, context, and annotations in one place — far more comprehensive than traditional text-based reports ever could be.' },
  { n: '4', icon: 'ico-link', title: 'Integration-Ready Design', desc: 'Slots into existing PM, BIM, and asset management workflows — bridging field observations and digital project infrastructure.' },
  { n: '5', icon: 'ico-shield', title: 'Audit-Ready Traceability', desc: 'Every action recorded. Critical for compliance, accountability, and legal clarity — whether a routine punch-list or a legal dispute.' },
  { n: '6', icon: 'ico-trend', title: 'Scalable for Enterprise', desc: 'Single-site contractor, multi-project firm, or large owner managing hundreds of assets — Inspecter AI scales with you seamlessly.' },
]

export function Why() {
  return (
    <section id="why" style={{ background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: 'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,5rem)' }}>
        <div className="rv" style={{ maxWidth: 600, marginBottom: '4rem' }}>
          <Eyebrow>Differentiators</Eyebrow>
          <h2 style={{ fontFamily: "'Inter', Semibold", fontSize: 'clamp(2.5rem,4.5vw,4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.0, marginBottom: '1.25rem' }}>
            Why teams choose <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--lime)' }}>Inspecter AI</em>
          </h2>
          <p style={{ fontSize: '0.95rem', fontWeight: 300, color: 'var(--txt2)', lineHeight: 1.85 }}>Speed without sacrificing rigor. Consistency without restricting flexibility. Enterprise-ready without enterprise complexity.</p>
        </div>
        <div className="rv why-grid">
          {whyData.map((item, i) => (
            <div key={i} className="card-spot" style={{
              padding: '2.5rem 2rem',
              borderRight: (i + 1) % 3 !== 0 ? '1px solid var(--div)' : undefined,
              borderTop: i >= 3 ? '1px solid var(--div)' : undefined,
              position: 'relative', overflow: 'hidden', transition: 'border-color 0.4s',
            }}
              onMouseMove={e => {
                const el = e.currentTarget as HTMLElement
                const r = el.getBoundingClientRect()
                const x = e.clientX - r.left
                const y = e.clientY - r.top
                el.style.background = `radial-gradient(380px circle at ${x}px ${y}px, rgba(255,111,29,0.09), transparent 65%)`
                const ico = el.querySelector('.why-ico') as HTMLElement
                if (ico) { ico.style.borderColor = 'var(--lime)'; ico.style.background = 'var(--lime-dim)' }
                const num = el.querySelector('.why-num') as HTMLElement
                if (num) num.style.opacity = '0.75'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.background = ''
                const ico = el.querySelector('.why-ico') as HTMLElement
                if (ico) { ico.style.borderColor = ''; ico.style.background = '' }
                const num = el.querySelector('.why-num') as HTMLElement
                if (num) num.style.opacity = '0.45'
              }}
            >
              <div className="why-num" style={{ position: 'absolute', top: '1rem', right: '1.25rem', fontFamily: "'Inter', Semibold", fontSize: '4rem', fontWeight: 700, color: 'var(--txt2)', lineHeight: 1, opacity: 0.45, userSelect: 'none', transition: 'color 0.35s, opacity 0.35s' }}>{item.n}</div>
              <div className="why-ico" style={{ width: 40, height: 40, borderRadius: 12, border: '1px solid var(--div2)', display: 'grid', placeItems: 'center', marginBottom: '1.5rem', transition: 'border-color 0.35s, background 0.35s' }}>
                <svg style={{ width: 18, height: 18, stroke: 'var(--txt2)', strokeWidth: 1.5, fill: 'none' }}><use href={`#${item.icon}`} /></svg>
              </div>
              <h3 style={{ fontFamily: "'Inter', Semibold", fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '0.6rem', lineHeight: 1.2 }}>{item.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--txt2)', lineHeight: 1.7, fontWeight: 300 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   ROADMAP
══════════════════════════════════ */
const roadmapData = [
  { title: 'Computer Vision Defect Detection', desc: 'Automatically detect cracks, leaks, and safety hazards Inspect photos — pre-populating findings before inspectors write a word.', status: 'building' },
  { title: 'Geolocation Map Annotation', desc: 'Tag observations on floor-plans or site maps so spatial context is instantly clear and shareable with every stakeholder and engineer.', status: 'building' },
  { title: 'Progress Tracking Dashboards', desc: 'Time-lapse views collating repeated inspections — showing progress, improvements, and recurring issues over entire project lifetimes.', status: 'planned' },
  { title: 'BIM / Revit / IFC Integration', desc: 'Push inspection findings directly into BIM and project management systems so resolution becomes part of the broader digital workflow.', status: 'planned' },
  { title: 'Custom Template Builder', desc: 'Define report logic, required fields, numbering schemes, and export formats for firms with specific QC standards or branding requirements.', status: 'planned' },
  { title: 'Full Mobile + Web Parity', desc: 'Complete feature parity between field mobile and office web — one platform, every workflow, any environment, any device.', status: 'planned' },
]

export function Roadmap() {
  return (
    <section id="roadmap" style={{ background: 'var(--bg3)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: 'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,5rem)' }}>
        <div className="rv" style={{ maxWidth: 600, marginBottom: '3.5rem' }}>
          <Eyebrow>Roadmap</Eyebrow>
          <h2 style={{ fontFamily: "'Inter', Semibold", fontSize: 'clamp(2.5rem,4.5vw,4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.0 }}>
            What&apos;s <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--lime)' }}>coming next</em>
          </h2>
        </div>
        <div>
          {roadmapData.map((item, i) => (
            <div key={i} className={`rv ${i % 3 === 1 ? 'd1' : i % 3 === 2 ? 'd2' : ''} roadmap-row`}>
              <div className="card-row" style={{ flex: 1, padding: '1.75rem 2rem' }}>
                <div style={{ fontFamily: "'Inter', Semibold", fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>{item.title}</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--txt2)', lineHeight: 1.7, fontWeight: 300 }}>{item.desc}</div>
              </div>
              <div className="roadmap-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0, width: 140, fontFamily: "'Inter', sans-serif", fontSize: '0.78rem', fontWeight: 500, color: item.status === 'building' ? 'var(--lime)' : 'var(--txt2)', letterSpacing: '0.02em' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: item.status === 'building' ? 'var(--lime)' : 'var(--txt3)', display: 'block', flexShrink: 0, animation: item.status === 'building' ? 'livepulse 2s infinite' : 'none' }} />
                {item.status === 'building' ? 'In development' : 'Planned'}
              </div>
            </div>
          ))}
          <div style={{ borderBottom: '1px solid var(--div)' }} />
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   CTA
══════════════════════════════════ */
export function CTA() {
  const [modalOpen, setModalOpen] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <>
      <section id="cta" style={{ background: 'var(--bg)', padding: 'clamp(6rem,14vw,12rem) clamp(1.5rem,5vw,5rem)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 55% 55% at 25% 60%, rgba(200,255,71,.07), transparent 60%), radial-gradient(ellipse 45% 45% at 75% 35%, rgba(255,99,71,.05), transparent 60%)' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontFamily: "'Inter', Semibold", fontSize: 'clamp(8rem,18vw,18rem)', fontWeight: 700, fontStyle: 'italic', color: 'var(--txt)', opacity: 0.02, pointerEvents: 'none', whiteSpace: 'nowrap', letterSpacing: '-0.06em', userSelect: 'none', lineHeight: 1 }}>Inspecter</div>
        <div className="rv" style={{ position: 'relative', zIndex: 2, maxWidth: 760, margin: '0 auto' }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--lime)', marginBottom: '1.5rem', display: 'block' }}>Your Field Co-Pilot</span>
          <h2 style={{ fontFamily: "'Inter', Semibold", fontSize: 'clamp(3rem,6vw,5.5rem)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 0.96, marginBottom: '1.5rem' }}>
            Ready to transform<br />your{' '}
            <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--lime)' }}>field reports?</em>
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--txt2)', lineHeight: 1.85, marginBottom: '3rem', fontWeight: 300 }}>Join inspection teams already saving hours per site visit. From raw observation to audit-ready report — Inspecter AI handles the heavy lifting so you can focus on what actually matters.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setModalOpen(true)}
              style={{ background: 'var(--lime)', color: '#0C0906', fontFamily: "'Instrument Sans', sans-Semibold", fontWeight: 600, fontSize: '1rem', padding: '0.9rem 2.25rem', borderRadius: 999, border: 'none', transition: 'filter 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.filter = 'brightness(0.88)')}
              onMouseLeave={e => (e.currentTarget.style.filter = '')}
            >
              Schedule Demo
            </button>
            <button style={{ fontSize: '1rem', fontFamily: "'Instrument Sans', sans-Semibold", fontWeight: 500, padding: '0.9rem 2rem', borderRadius: 999, border: '2px solid var(--lime)', background: 'transparent', color: 'var(--lime)', transition: 'background 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--lime-dim)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              onClick={() => setVideoOpen(true)}
            >
              Watch Demo
            </button>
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

/* ══════════════════════════════════
   FOOTER
══════════════════════════════════ */
export function Footer() {
  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '1px solid var(--div)', padding: '2.5rem clamp(1.5rem,5vw,5rem)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
      <div>
        <div style={{ fontFamily: "'Inter', Semibold", fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <div style={{ width: 26, height: 26, background: 'var(--lime)', borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#0C0906" strokeWidth="2.5" style={{ width: 12, height: 12 }}>
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          InspectAI
        </div>
        <small style={{ fontSize: '0.75rem', color: 'var(--txt3)' }}>© 2026 Inspecter AI. Built for teams who can&apos;t afford to get it wrong.</small>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {['Privacy', 'Terms', 'Docs', 'Contact'].map(link => (
          <a key={link} href="#" style={{ fontSize: '0.78rem', color: 'var(--txt3)', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--lime)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt3)')}
          >{link}</a>
        ))}
      </div>
    </footer>
  )
}
