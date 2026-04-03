import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Icons from '@/components/Icons'
import ClientEffects from '@/components/ClientEffects'
import Script from 'next/script'

export const metadata = {
  title: 'Events — Inspecter AI',
  description: 'Join Palaver AI at upcoming conferences, webinars, and industry events to learn more about AI innovation and enterprise transformation.',
}

export default function Events() {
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
            width: '100%',
          }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: 600,
              color: 'var(--txt)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}>
              Events
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
              color: 'var(--txt2)',
              lineHeight: 1.75,
              fontWeight: 300,
            }}>
              Join us at upcoming conferences, webinars, and industry events to learn more about AI innovation and enterprise transformation.
            </p>

            <div style={{ width: '100%' }}>
              <div data-events-calendar-app data-project-id="proj_Hh85IVro9HDRreCvlB9FH" />
              <Script src="//dist.eventscalendar.co/embed.js" strategy="afterInteractive" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
