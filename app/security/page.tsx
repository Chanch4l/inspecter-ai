import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Icons from '@/components/Icons'
import ClientEffects from '@/components/ClientEffects'

export const metadata = {
  title: 'Security — Inspecter AI',
  description: 'Learn how Palaver AI protects your data and ensures a safe, secure experience on our platform.',
}

export default function Security() {
  return (
    <>
      <Icons />
      <ClientEffects />
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <div style={{
          maxWidth: 860,
          margin: '0 auto',
          padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 3rem) clamp(4rem, 8vw, 6rem)',
        }}>

          {/* Header */}
          <div style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: 600,
              color: 'var(--txt)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              marginBottom: '0.75rem',
            }}>
              Secu<span style={{ color: 'var(--lime)' }}>rity</span>
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--txt2)', fontWeight: 300 }}>
              Last Updated: Nov, 04th 2025
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Introduction */}
            <div style={{
              background: 'var(--bg2)',
              border: '1px solid var(--div)',
              borderRadius: 14,
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}>
              <p style={{
                fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                At PalaverAI™, we take the security and privacy of our users seriously. This page outlines the measures we have implemented to protect your data and ensure a safe and secure experience when using our platform.
              </p>
            </div>

            {/* Security measures */}
            <div style={{
              background: 'var(--bg2)',
              border: '1px solid var(--div)',
              borderRadius: 14,
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
            }}>
              {[
                {
                  title: 'Data Encryption',
                  body: 'All sensitive data transmitted between our servers and your device is encrypted using the latest encryption protocols. This ensures that your information remains secure and protected from unauthorized access.',
                },
                {
                  title: 'Two-Factor Authentication (2FA)',
                  body: 'To further enhance your account security, we offer Two-Factor Authentication (2FA). Enabling 2FA will require an additional verification step when logging into your account, making it more difficult for unauthorized users to access your account.',
                },
                {
                  title: 'Regular Security Audits',
                  body: 'We regularly conduct security audits and vulnerability assessments to identify and fix potential threats. This proactive approach helps us stay ahead of emerging security risks.',
                },
                {
                  title: 'Secure Payment Processing',
                  body: 'When making payments, we use trusted and secure payment gateways. Your credit card and payment information is processed using industry-standard security measures, including encryption and tokenization, ensuring your data is protected.',
                },
              ].map(({ title, body }, i, arr) => (
                <div key={title}>
                  <h2 style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)',
                    fontWeight: 600,
                    color: 'var(--txt)',
                    marginBottom: '0.6rem',
                    letterSpacing: '-0.01em',
                  }}>
                    {title}
                  </h2>
                  <p style={{
                    fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                    color: 'var(--txt2)',
                    lineHeight: 1.85,
                    fontWeight: 300,
                  }}>
                    {body}
                  </p>
                  {i < arr.length - 1 && (
                    <div style={{ marginTop: '1.75rem', borderTop: '1px solid var(--div)' }} />
                  )}
                </div>
              ))}
            </div>

            {/* User Data Privacy */}
            <div style={{
              background: 'var(--bg2)',
              border: '1px solid var(--div)',
              borderRadius: 14,
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)',
                fontWeight: 600,
                color: 'var(--txt)',
                marginBottom: '0.85rem',
                letterSpacing: '-0.01em',
              }}>
                User Data Privacy
              </h2>
              <p style={{
                fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                We are committed to safeguarding your personal data. Our privacy policy outlines how we collect, use, and protect your information. We will never sell your personal information to third parties.
              </p>
            </div>

            {/* Reporting Security Issues */}
            <div style={{
              background: 'var(--bg2)',
              border: '1px solid var(--div)',
              borderRadius: 14,
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)',
                fontWeight: 600,
                color: 'var(--txt)',
                marginBottom: '0.85rem',
                letterSpacing: '-0.01em',
              }}>
                Reporting Security Issues
              </h2>
              <p style={{
                fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                If you believe you&apos;ve encountered a security vulnerability on our platform, please reach out to our security team at{' '}
                <a href="mailto:security@palaverai.com" style={{ color: 'var(--lime)', fontWeight: 500 }}>
                  security@palaverai.com
                </a>
                . We appreciate your help in keeping our systems secure.
              </p>
            </div>

            {/* Security Best Practices */}
            <div style={{
              background: 'var(--bg2)',
              border: '1px solid var(--div)',
              borderRadius: 14,
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)',
                fontWeight: 600,
                color: 'var(--txt)',
                marginBottom: '0.85rem',
                letterSpacing: '-0.01em',
              }}>
                Security Best Practices
              </h2>
              <p style={{
                fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                We encourage all users to follow these best practices to protect their accounts: Use a strong, unique password for your account. Enable Two-Factor Authentication (2FA). Avoid sharing your account credentials with anyone.
              </p>
            </div>

            {/* Contact and Closing */}
            <div style={{
              background: 'var(--bg2)',
              border: '1px solid var(--div)',
              borderRadius: 14,
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}>
              <p style={{
                fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                For more information or assistance, please contact our support team. Thank you for trusting PalaverAI™ with your information.{' '}
                <a href="mailto:support@palaverai.com" style={{ color: 'var(--lime)', fontWeight: 500 }}>
                  support@palaverai.com
                </a>
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
