import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Icons from '@/components/Icons'
import ClientEffects from '@/components/ClientEffects'

export const metadata = {
  title: 'About Us — Inspecter AI',
  description: 'Meet the Palaver AI team — architects of enterprise intelligence transforming business operations through advanced AI.',
}

export default function AboutUs() {
  return (
    <>
      <Icons />
      <ClientEffects />
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        {/* Hero */}
        <section style={{
          maxWidth: 1300,
          margin: '0 auto',
          padding: 'clamp(4rem, 10vw, 8rem) clamp(1.5rem, 5vw, 5rem) clamp(2rem, 5vw, 4rem)',
          textAlign: 'center',
        }}>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            fontWeight: 600,
            color: 'var(--txt)',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            About the <span style={{ color: 'var(--lime)' }}>Palaver AI™</span> Team
          </h1>
        </section>

        {/* Content sections */}
        <section style={{
          maxWidth: 1300,
          margin: '0 auto',
          padding: '0 clamp(1.5rem, 5vw, 5rem) clamp(4rem, 8vw, 7rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(3rem, 6vw, 5rem)',
        }}>

          {/* Architects of Enterprise Intelligence */}
          <div style={{
            background: 'var(--bg2)',
            border: '1px solid var(--div)',
            borderRadius: 16,
            padding: 'clamp(2rem, 4vw, 3.5rem)',
          }}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 600,
              color: 'var(--txt)',
              marginBottom: '1.25rem',
              letterSpacing: '-0.01em',
            }}>
              Architects of Enterprise Intelligence
            </h2>
            <p style={{
              fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
              color: 'var(--txt2)',
              lineHeight: 1.85,
              fontWeight: 300,
              maxWidth: 820,
            }}>
              We are a team of passionate AI innovators committed to transforming business operations through advanced artificial intelligence solutions. Our team's diverse expertise spans solutions architecture, systems infrastructure, technical design, business strategy, operations, and various industry verticals. This multidisciplinary background enables us to address complex challenges and deliver revolutionary products that drive real-world success for the enterprise.
            </p>
          </div>

          {/* The Power of Palaver AI */}
          <div style={{
            background: 'var(--bg2)',
            border: '1px solid var(--div)',
            borderRadius: 16,
            padding: 'clamp(2rem, 4vw, 3.5rem)',
          }}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 600,
              color: 'var(--txt)',
              marginBottom: '1.25rem',
              letterSpacing: '-0.01em',
            }}>
              The Power of Palaver AI™: Experience and Innovation
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
                maxWidth: 820,
              }}>
                Our leadership brings world-class experience from the forefront of technology and business. Our{' '}
                <span style={{ color: 'var(--txt)', fontWeight: 500 }}>CTO &amp; Chief AI Architect</span> is an Ex-Amazon Principal Engineer who was the architect for over 10 worldwide projects, including core AI features for AWS Textract Analyze ID and AWS Rekognition Liveness. Our{' '}
                <span style={{ color: 'var(--txt)', fontWeight: 500 }}>COO &amp; CPO</span> has previously worked as Head of Product, Operations, &amp; Strategy, is a former Solutions Architect, and start-up co-founder with recent history focused on building AI Applications for the enterprise.
              </p>
              <p style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
                maxWidth: 820,
              }}>
                The engineering core is equally formidable, specializing in Generative AI &amp; RAG Pipeline Development (achieving 95% enhanced retrieval efficiency with proprietary GraphRAG solutions), Scalable Backend &amp; Cloud Engineering (reducing operational costs by up to 99%), and LLM Security Frameworks. This is balanced by AI-Powered UI/UX Design expertise, ensuring complex AI tools are intuitive and boost user task efficiency.
              </p>
            </div>
          </div>

          {/* Advisory Board */}
          <div style={{
            background: 'var(--bg2)',
            border: '1px solid var(--div)',
            borderRadius: 16,
            padding: 'clamp(2rem, 4vw, 3.5rem)',
          }}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 600,
              color: 'var(--txt)',
              marginBottom: '1.25rem',
              letterSpacing: '-0.01em',
            }}>
              Advisory Board
            </h2>
            <p style={{
              fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
              color: 'var(--txt2)',
              lineHeight: 1.85,
              fontWeight: 300,
              maxWidth: 820,
            }}>
              The advisory board of Palaver AI possesses a formidable collective gravitas, unifying deep expertise across critical domains essential for an innovative AI enterprise. This group includes high-impact growth and finance leaders, a seasoned business and board advisor, a senior sales leader with a track record of delivering over $500M in annualized bookings across global technology sectors, and an expert in internal financial control and audit, who collectively provide the strategic and financial scaffolding necessary for accelerated scaling. The board's technical and legal foundation is equally strong, featuring an Advisor in Healthcare IT (HIT) to inform sector-specific technology deployment and an accomplished Patent Attorney to guide intellectual property strategy. This exceptional blend of strategic vision, financial discipline, legal acumen and technological experience positions the advisory board to offer invaluable, comprehensive guidance as Palaver AI navigates growth, financial health, and market expansion.
            </p>
          </div>

          {/* Collective Impact */}
          <div style={{
            background: 'var(--bg2)',
            border: '1px solid var(--div)',
            borderRadius: 16,
            padding: 'clamp(2rem, 4vw, 3.5rem)',
          }}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 600,
              color: 'var(--txt)',
              marginBottom: '1.25rem',
              letterSpacing: '-0.01em',
            }}>
              Collective Impact
            </h2>

            {/* Stats row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1.5rem',
              marginBottom: '1.75rem',
            }}>
              {[
                { value: '100+', label: 'Patents Issued' },
                { value: '$1B+', label: 'In Sales Driven' },
                { value: '99%', label: 'Cost Reduction Possible' },
                { value: '95%', label: 'RAG Retrieval Efficiency' },
              ].map(({ value, label }) => (
                <div key={label} style={{
                  background: 'var(--bg3)',
                  border: '1px solid var(--div)',
                  borderRadius: 12,
                  padding: '1.5rem',
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
                    fontWeight: 700,
                    color: 'var(--lime)',
                    lineHeight: 1,
                    marginBottom: '0.5rem',
                  }}>{value}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--txt2)', fontWeight: 400 }}>{label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
                maxWidth: 820,
              }}>
                The collective impact of the Palaver AI™ team is defined by proven success at the highest level of enterprise technology. Our innovations have resulted in a portfolio of over 100+ patents issued. We possess a clear track record of delivering business transformation, whether by driving significant revenue growth (over $1B in sales) or achieving massive operational cost savings.
              </p>
              <p style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
                color: 'var(--txt2)',
                lineHeight: 1.85,
                fontWeight: 300,
                maxWidth: 820,
              }}>
                We offer Full-Stack &amp; Secure Delivery, mastering the product life cycle from Principal-level system architecture and secure backend development to the final AI-driven, user-centric interface.
              </p>
            </div>
          </div>

        </section>
      </main>
      <Footer />
    </>
  )
}
