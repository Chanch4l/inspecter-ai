import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Icons from '@/components/Icons'
import ClientEffects from '@/components/ClientEffects'

export const metadata = {
  title: 'Terms of Service — Inspecter AI',
  description: 'Terms of Service for Palaver AI and Inspecter AI services.',
}

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using PalaverAI™, you agree to be bound by these Terms and any applicable laws and regulations. If you do not agree to these Terms, please do not use our website.',
  },
  {
    title: '2. Changes to Terms',
    body: 'We reserve the right to update or modify these Terms at any time. Any changes will be posted on this page with an updated revision date. It is your responsibility to review these Terms regularly. Your continued use of the website after any such changes constitutes your acceptance of the new Terms.',
  },
  {
    title: '3. User Accounts',
    body: 'In order to access certain features or services of our website, you may need to create an account. You agree to provide accurate and complete information during registration and to update it as necessary. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.',
  },
  {
    title: '4. Use of the Website',
    body: 'You agree to use the website only for lawful purposes and in accordance with these Terms. You are prohibited from engaging in any activity that disrupts or interferes with the functioning of the website or violates the rights of others.',
  },
  {
    title: '5. Intellectual Property',
    body: 'All content on the website, including text, graphics, logos, images, and software, is the property of PalaverAI™ or its licensors and is protected by copyright and intellectual property laws. You may not use, copy, or distribute any content without permission, except as allowed by law.',
  },
  {
    title: '6. Privacy Policy',
    body: 'Your use of the website is also governed by our Privacy Policy, which can be found at /privacy-policy. By using the website, you consent to the collection and use of your information as described in the Privacy Policy.',
  },
  {
    title: '7. Third-Party Links',
    body: 'Our website may contain links to third-party websites. We do not control, and are not responsible for, the content or practices of any third-party sites. We encourage you to review the terms and privacy policies of any third-party sites before using them.',
  },
  {
    title: '8. Disclaimers',
    body: 'The content and services provided on the website are offered on an "as-is" and "as-available" basis. We make no warranties or representations regarding the accuracy, reliability, or availability of the website or its content.',
  },
  {
    title: '9. Limitation of Liability',
    body: 'To the fullest extent permitted by law, PalaverAI™ shall not be liable for any damages arising out of or in connection with your use of the website, including but not limited to direct, indirect, incidental, or consequential damages.',
  },
  {
    title: '10. Indemnification',
    body: 'You agree to indemnify and hold harmless PalaverAI™, its affiliates, employees, and agents from any claims, damages, losses, or liabilities arising from your use of the website, violation of these Terms, or infringement of any intellectual property or other rights.',
  },
  {
    title: '11. Governing Law',
    body: 'These Terms shall be governed by and construed in accordance with the laws, without regard to its conflict of law principles.',
  },
]

export default function TermsOfService() {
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
              Terms of <span style={{ color: 'var(--lime)' }}>Service</span>
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--txt2)', fontWeight: 300 }}>
              Last Updated: Nov, 04th 2025
            </p>
          </div>

          {/* Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {sections.map(({ title, body }) => (
              <div key={title} style={{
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
              </div>
            ))}

            {/* 12. Contact Us — separate because it has a mailto link */}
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
                12. Contact Us
              </h2>
              <p style={{
                fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                If you have any questions about these Terms of Service, please contact us at:{' '}
                <a
                  href="mailto:support@palaverai.com"
                  style={{ color: 'var(--lime)', fontWeight: 500 }}
                >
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
