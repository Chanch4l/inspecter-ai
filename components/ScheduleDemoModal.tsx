'use client'

import { useState, useEffect, useRef } from 'react'

type Plan = 'Basic' | 'Professional' | 'Enterprise' | null

interface Props {
  plan: Plan
  onClose: () => void
}

const industries = [
  'Construction & Engineering', 'Real Estate', 'Facilities Management',
  'Oil & Gas', 'Manufacturing', 'Government & Public Sector',
  'Healthcare', 'Utilities & Infrastructure', 'Other',
]

const dataVolumes = [
  'Less than 1 GB / month', '1–10 GB / month',
  '10–100 GB / month', '100 GB+ / month', 'Not sure yet',
]

const dataSources = [
  'CRM', 'ERP', 'Google Sheets', 'Excel', 'Cloud Storage', 'API Integration', 'Other',
]

const input: React.CSSProperties = {
  width: '100%',
  background: 'var(--bg3)',
  border: '1px solid var(--div2)',
  borderRadius: 10,
  padding: '0.7rem 1rem',
  fontSize: '0.9rem',
  color: 'var(--txt)',
  fontFamily: "'Inter', sans-serif",
  outline: 'none',
  transition: 'border-color 0.2s',
}

const label: React.CSSProperties = {
  fontSize: '0.78rem',
  fontWeight: 500,
  color: 'var(--txt2)',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  marginBottom: '0.4rem',
  display: 'block',
}

const sectionHeading: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: '1.15rem',
  fontWeight: 600,
  color: 'var(--txt)',
  marginBottom: '1rem',
  paddingBottom: '0.5rem',
  borderBottom: '1px solid var(--div)',
}

const row: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '1rem',
}

export default function ScheduleDemoModal({ plan, onClose }: Props) {
  const [checkedSources, setCheckedSources] = useState<string[]>([])
  const [agreedTerms, setAgreedTerms] = useState(false)
  const [subscribeUpdates, setSubscribeUpdates] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const toggleSource = (src: string) =>
    setCheckedSources(prev =>
      prev.includes(src) ? prev.filter(s => s !== src) : [...prev, src]
    )

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(12, 9, 6, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div style={{
        position: 'relative',
        background: 'var(--bg2)',
        border: '1px solid var(--div2)',
        borderRadius: 20,
        width: '100%',
        maxWidth: 720,
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 40px 120px rgba(0,0,0,0.6)',
        padding: 'clamp(1.5rem, 4vw, 2.5rem)',
      }}>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '1.25rem', right: '1.25rem',
            width: 36, height: 36, borderRadius: 999,
            border: '1px solid var(--div2)', background: 'var(--bg3)',
            color: 'var(--txt2)', display: 'grid', placeItems: 'center',
            cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = 'var(--lime)'; el.style.color = 'var(--lime)' }}
          onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = ''; el.style.color = '' }}
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {submitted ? (
          /* ── Success state ── */
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'var(--lime-dim)', border: '1px solid var(--lime)',
              display: 'grid', placeItems: 'center', margin: '0 auto 1.5rem',
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: '2rem', fontWeight: 600, color: 'var(--txt)', marginBottom: '0.75rem' }}>
              Request Received!
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--txt2)', lineHeight: 1.75, maxWidth: 400, margin: '0 auto 2rem' }}>
              Thank you for reaching out. Our team will contact you within 1–2 business days to schedule your demo.
            </p>
            <button
              onClick={onClose}
              style={{
                background: 'var(--lime)', color: '#0C0906',
                fontFamily: "'Inter', sans-serif", fontWeight: 600,
                fontSize: '0.95rem', padding: '0.75rem 2rem',
                borderRadius: 999, border: 'none', cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Header */}
            <div style={{ marginBottom: '1.75rem', paddingRight: '2.5rem' }}>
              <h2 style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(1.4rem, 3vw, 1.9rem)',
                fontWeight: 700, color: 'var(--txt)',
                lineHeight: 1.2, letterSpacing: '-0.02em',
              }}>
                Schedule a Demo{plan ? <span style={{ color: 'var(--lime)' }}> — {plan}</span> : ''}
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.88rem', color: 'var(--txt2)', marginTop: '0.4rem', fontWeight: 400 }}>
                Fill in the details below and we&apos;ll be in touch within 1–2 business days.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

              {/* 1. Contact Information */}
              <div>
                <div style={sectionHeading}>1. Contact Information</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={row}>
                    <div>
                      <label style={label}>Full Name <span style={{ color: 'var(--lime)' }}>*</span></label>
                      <input required style={input} placeholder="Jane Smith"
                        onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                        onBlur={e => (e.target.style.borderColor = '')} />
                    </div>
                    <div>
                      <label style={label}>Work Email <span style={{ color: 'var(--lime)' }}>*</span></label>
                      <input required type="email" style={input} placeholder="jane@company.com"
                        onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                        onBlur={e => (e.target.style.borderColor = '')} />
                    </div>
                  </div>
                  <div>
                    <label style={label}>Phone Number <span style={{ color: 'var(--txt3)' }}>(optional)</span></label>
                    <input type="tel" style={input} placeholder="+1 (555) 000-0000"
                      onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                      onBlur={e => (e.target.style.borderColor = '')} />
                  </div>
                </div>
              </div>

              {/* 2. Company Information */}
              <div>
                <div style={sectionHeading}>2. Company Information</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={row}>
                    <div>
                      <label style={label}>Company Name <span style={{ color: 'var(--lime)' }}>*</span></label>
                      <input required style={input} placeholder="Acme Corp"
                        onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                        onBlur={e => (e.target.style.borderColor = '')} />
                    </div>
                    <div>
                      <label style={label}>Company Website <span style={{ color: 'var(--txt3)' }}>(optional)</span></label>
                      <input type="url" style={input} placeholder="https://acme.com"
                        onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                        onBlur={e => (e.target.style.borderColor = '')} />
                    </div>
                  </div>
                  <div style={row}>
                    <div>
                      <label style={label}>Industry <span style={{ color: 'var(--lime)' }}>*</span></label>
                      <select required style={{ ...input, appearance: 'none' }}
                        onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                        onBlur={e => (e.target.style.borderColor = '')}>
                        <option value="">Select industry…</option>
                        {industries.map(i => <option key={i} value={i}>{i}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={label}>Company Size <span style={{ color: 'var(--lime)' }}>*</span></label>
                      <select required style={{ ...input, appearance: 'none' }}
                        onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                        onBlur={e => (e.target.style.borderColor = '')}>
                        <option value="">Select size…</option>
                        {['1–10', '11–50', '51–200', '200+'].map(s => <option key={s} value={s}>{s} employees</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Use Case */}
              <div>
                <div style={sectionHeading}>3. Use Case / Requirements</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={label}>Primary Goal or Use Case</label>
                    <input style={input} placeholder="e.g. Automate field inspection reports for our construction projects"
                      onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                      onBlur={e => (e.target.style.borderColor = '')} />
                  </div>
                  <div>
                    <label style={label}>Data Sources to Connect</label>
                    <div style={{
                      display: 'flex', flexWrap: 'wrap', gap: '0.6rem',
                    }}>
                      {dataSources.map(src => {
                        const checked = checkedSources.includes(src)
                        return (
                          <button
                            key={src}
                            type="button"
                            onClick={() => toggleSource(src)}
                            style={{
                              padding: '0.4rem 0.85rem',
                              borderRadius: 999,
                              border: `1px solid ${checked ? 'var(--lime)' : 'var(--div2)'}`,
                              background: checked ? 'var(--lime-dim)' : 'var(--bg3)',
                              color: checked ? 'var(--lime)' : 'var(--txt2)',
                              fontSize: '0.82rem',
                              fontFamily: "'Inter', sans-serif",
                              fontWeight: 500,
                              cursor: 'pointer',
                              transition: 'all 0.18s',
                            }}
                          >
                            {src}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Expected Usage */}
              <div>
                <div style={sectionHeading}>4. Expected Usage <span style={{ fontSize: '0.75rem', color: 'var(--txt3)', fontFamily: "'Inter', sans-serif", fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></div>
                <div style={row}>
                  <div>
                    <label style={label}>Team Members Expected</label>
                    <input type="number" min={1} style={input} placeholder="e.g. 25"
                      onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                      onBlur={e => (e.target.style.borderColor = '')} />
                  </div>
                  <div>
                    <label style={label}>Monthly Data Volume</label>
                    <select style={{ ...input, appearance: 'none' }}
                      onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                      onBlur={e => (e.target.style.borderColor = '')}>
                      <option value="">Select volume…</option>
                      {dataVolumes.map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* 5. Additional Notes */}
              <div>
                <div style={sectionHeading}>5. Additional Notes</div>
                <label style={label}>Message / Special Requirements</label>
                <textarea
                  rows={4}
                  style={{ ...input, resize: 'vertical', lineHeight: 1.7 }}
                  placeholder="Anything else we should know before the demo?"
                  onFocus={e => (e.target.style.borderColor = 'var(--lime)')}
                  onBlur={e => (e.target.style.borderColor = '')}
                />
              </div>

              {/* 6. Consent */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    required
                    checked={agreedTerms}
                    onChange={e => setAgreedTerms(e.target.checked)}
                    style={{ marginTop: '0.15rem', accentColor: 'var(--lime)', width: 16, height: 16, flexShrink: 0 }}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--txt2)', lineHeight: 1.6 }}>
                    I agree to the{' '}
                    <a href="/terms-of-service" target="_blank" style={{ color: 'var(--lime)', fontWeight: 500 }}>Terms of Service</a>
                    {' '}&amp;{' '}
                    <a href="/privacy-policy" target="_blank" style={{ color: 'var(--lime)', fontWeight: 500 }}>Privacy Policy</a>.
                    <span style={{ color: 'var(--lime)' }}> *</span>
                  </span>
                </label>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={subscribeUpdates}
                    onChange={e => setSubscribeUpdates(e.target.checked)}
                    style={{ marginTop: '0.15rem', accentColor: 'var(--lime)', width: 16, height: 16, flexShrink: 0 }}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--txt2)', lineHeight: 1.6 }}>
                    Subscribe to product updates and announcements.
                  </span>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'var(--lime)',
                  color: '#0C0906',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                  padding: '0.95rem',
                  borderRadius: 999,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'filter 0.2s',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={e => (e.currentTarget.style.filter = 'brightness(0.88)')}
                onMouseLeave={e => (e.currentTarget.style.filter = '')}
              >
                Schedule a Demo →
              </button>

            </div>
          </form>
        )}
      </div>
    </div>
  )
}
