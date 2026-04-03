import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Icons from '@/components/Icons'
import ClientEffects from '@/components/ClientEffects'

export const metadata = {
  title: 'Privacy Policy — Inspecter AI',
  description: 'Privacy Policy for Palaver AI and Inspecter AI services.',
}

const sections = [
  {
    title: '1. Information We Collect',
    body: 'We may collect and process the following types of personal information: Personal Identification Information: Name, email address, phone number, etc. Payment Information: Credit card details and other payment-related information when you make a purchase. Usage Data: Information about how you use our website, services, and products, including IP addresses, browser types, and device information. Cookies and Tracking Technologies: We may use cookies to enhance your user experience. You can control cookie settings through your browser.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use the information we collect for various purposes, including but not limited to: To provide and improve our services. To process transactions and send you transaction-related communications. To respond to your inquiries and provide customer support. To send you promotional materials, updates, and newsletters (you can opt-out at any time). To analyze website usage and improve user experience. To comply with legal obligations and protect our rights.',
  },
  {
    title: '3. How We Share Your Information',
    body: 'We do not sell, trade, or rent your personal information to third parties. However, we may share your information with trusted third-party partners or service providers who assist us in operating our website, conducting business, or servicing you, under strict confidentiality agreements. These third parties may include: Payment processors. Email marketing services. Analytics providers. We may also disclose your information when required by law or to protect the rights, property, or safety of PalaverAI™ or others.',
  },
  {
    title: '4. Data Security',
    body: 'We implement reasonable physical, technical, and administrative measures to protect your personal information from unauthorized access, use, or disclosure. However, no security system is 100% secure, and we cannot guarantee the absolute security of your data.',
  },
  {
    title: '5. Your Rights',
    body: 'Depending on your location, you may have the right to: Access, correct, or delete your personal data. Object to or restrict certain processing activities. Withdraw your consent to processing (where consent is the basis for processing). To exercise any of these rights, please contact us at support@palaverai.com.',
  },
  {
    title: '6. Retention of Data',
    body: 'We will retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.',
  },
  {
    title: "7. Children's Privacy",
    body: 'Our services are not intended for individuals under the age of 13. We do not knowingly collect personal information from children. If we learn that we have inadvertently collected such information, we will take steps to delete it as soon as possible.',
  },
  {
    title: '8. Third-Party Links',
    body: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices or the content of those websites. We encourage you to read their privacy policies before providing them with any personal information.',
  },
  {
    title: '9. Changes to This Privacy Policy',
    body: 'We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any changes will be posted on this page, and the "Last Updated" date will be revised accordingly.',
  },
]

export default function PrivacyPolicy() {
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
              Privacy <span style={{ color: 'var(--lime)' }}>Policy</span>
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

            {/* 10. Contact Us — separate because it has a mailto link */}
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
                10. Contact Us
              </h2>
              <p style={{
                fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
              }}>
                If you have any questions or concerns about this Privacy Policy, please contact us at:{' '}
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
