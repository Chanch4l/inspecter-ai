import Icons from '@/components/Icons'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import ClientEffects from '@/components/ClientEffects'
import { Marquee, PainPoints } from '@/components/Sections1'
import { UseCases, Process, Why, Roadmap, CTA } from '@/components/Sections2'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Icons />
      <ClientEffects />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <PainPoints />
        <Features />
        <UseCases />
        <Process />
        <Why />
        <Roadmap />
        <CTA />
      </main>
      <Footer />

      {/* Keyframe styles injected globally */}
      <style>{`
        @keyframes marquee { to { transform: translateX(-50%); } }
        @keyframes pfill { to { width: var(--w); } }
        @keyframes livepulse { 0%,100%{opacity:1} 50%{opacity:.2} }
        @keyframes diagPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.3;transform:scale(.5)} }
        @keyframes floatTag { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
        @keyframes ucIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
        @keyframes ppIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }

        @media (max-width: 900px) {
          .nav-links-hide { display: none !important; }
        }
      `}</style>
    </>
  )
}
