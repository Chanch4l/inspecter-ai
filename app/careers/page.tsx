import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Icons from '@/components/Icons'
import ClientEffects from '@/components/ClientEffects'

export const metadata = {
  title: 'Careers — Inspecter AI',
  description: 'Join the Palaver AI team and help shape the future of AI-powered enterprise solutions.',
}

export default function Careers() {
  return (
    <>
      <Icons />
      <ClientEffects />
      <Navbar />
      <main style={{ paddingTop: '68px', minHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
        <section style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          maxWidth: 1300,
          margin: '0 auto',
          width: '100%',
          padding: 'clamp(4rem, 10vw, 8rem) clamp(1.5rem, 5vw, 5rem)',
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '2rem',
            maxWidth: 680,
          }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: 600,
              color: 'var(--txt)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}>
              Careers
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
              color: 'var(--txt2)',
              lineHeight: 1.75,
              fontWeight: 300,
            }}>
              Join our team and help shape the future of AI-powered enterprise solutions.
            </p>

            <div style={{
              width: '100%',
              background: 'var(--bg2)',
              border: '1px solid var(--div)',
              borderRadius: 16,
              padding: 'clamp(2rem, 4vw, 3rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}>
              <p style={{
                fontSize: 'clamp(1rem, 1.8vw, 1.1rem)',
                color: 'var(--txt)',
                fontWeight: 500,
                lineHeight: 1.6,
              }}>
                We&apos;re not hiring at the moment, but great things are coming!
              </p>

              <p style={{
                fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                If you think you&apos;d be a great fit for our team, we&apos;d still love to hear from you — send us your details at{' '}
                <a
                  href="mailto:careers@palaverai.com"
                  style={{ color: 'var(--lime)', fontWeight: 500 }}
                >
                  careers@palaverai.com
                </a>
                , and we&apos;ll reach out when the time is right.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
