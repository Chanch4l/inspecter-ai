'use client'

export default function Footer() {
  const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '0.85rem' }
  const heading: React.CSSProperties = { fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', fontWeight: 600, color: 'var(--lime)', marginBottom: '0.4rem' }
  const link: React.CSSProperties = { fontSize: '0.85rem', color: 'var(--txt2)', fontWeight: 400, cursor: 'pointer', transition: 'color 0.2s' }

  return (
    <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--div)' }}>
      {/* Main grid */}
      <div className="footer-grid" style={{ maxWidth: 1300, margin: '0 auto', padding: 'clamp(3.5rem,7vw,5.5rem) clamp(1.5rem,5vw,5rem)' }}>

        {/* Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <a href="https://palaverai.com/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block' }}>
            <img src="/logo-dark.png" alt="Inspecter AI" className="footer-logo-dark" style={{ height: 36, width: 'auto' }} />
            <img src="/logo-light.png" alt="Inspecter AI" className="footer-logo-light" style={{ height: 36, width: 'auto' }} />
          </a>
          <p style={{ fontSize: '0.85rem', color: 'var(--txt2)', lineHeight: 1.75, fontWeight: 300, maxWidth: 240 }}>
            Transforming field observations into structured, audit-ready reports — instantly and accurately.
          </p>
          {/* Social icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
            {[
              { label: 'Instagram', href: 'https://www.instagram.com/palaver.ai/', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
              { label: 'LinkedIn', href: 'https://linkedin.com/company/palaver-ai/', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
              { label: 'Twitter', href: 'https://x.com/PalaverAI', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
              { label: 'YouTube', href: 'https://www.youtube.com/@PalaverAI', path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
              { label: 'Facebook', href: 'https://www.facebook.com/palaverai', path: 'M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z' },
              { label: 'Bluesky', href: 'https://bsky.app/profile/palaverai.bsky.social', path: 'M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 01-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.204-.659-.299-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8z' },
            ].map(({ label, href, path }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid var(--div2)', display: 'grid', placeItems: 'center', color: 'var(--txt2)', transition: 'border-color 0.25s, color 0.25s, background 0.25s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--lime)'; el.style.color = 'var(--lime)'; el.style.background = 'var(--lime-dim)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = ''; el.style.color = ''; el.style.background = '' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d={path} /></svg>
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div style={col}>
          <div style={heading}>Contact Information</div>
          <a href="mailto:hello@palaverai.com" style={{ ...link, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--lime)')}
            onMouseLeave={e => (e.currentTarget.style.color = '')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            hello@palaverai.com
          </a>
          <a href="tel:+16503837570" style={{ ...link, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--lime)')}
            onMouseLeave={e => (e.currentTarget.style.color = '')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            +1 (650) 383-7570
          </a>
        </div>

        {/* Products */}
        <div style={col}>
          <div style={heading}>Products</div>
          {['Inspecter AI'].map(item => (
            <a key={item} href="#" style={link}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--lime)')}
              onMouseLeave={e => (e.currentTarget.style.color = '')}
            >{item}</a>
          ))}
        </div>

        {/* Company */}
        <div style={col}>
          <div style={heading}>Company</div>
          {[
            { label: 'About Us', href: '/about-us' },
            { label: 'Careers', href: '/careers' },
            { label: 'Events', href: '/events' },
          ].map(({ label, href }) => (
            <a key={label} href={href} style={link}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--lime)')}
              onMouseLeave={e => (e.currentTarget.style.color = '')}
            >{label}</a>
          ))}
        </div>

        {/* Legal */}
        <div style={col}>
          <div style={heading}>Legal</div>
          {[
            { label: 'Privacy Policy', href: '/privacy-policy' },
            { label: 'Terms of Service', href: '/terms-of-service' },
            { label: 'Security', href: '/security' },
          ].map(({ label, href }) => (
            <a key={label} href={href} style={link}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--lime)')}
              onMouseLeave={e => (e.currentTarget.style.color = '')}
            >{label}</a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--div)' }}>
        <div style={{ maxWidth: 1300, margin: '0 auto', padding: '1.5rem clamp(1.5rem,5vw,5rem)', textAlign: 'center' }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.88rem', color: 'var(--txt2)', letterSpacing: '0.04em' }}>
            © 2026 Inspecter AI. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  )
}
