import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function About() {
  useScrollAnimation()
  return (
    <>
      {/* Hero with beam echo */}
      <section className="relative py-24 lg:py-36 overflow-hidden"
        style={{ background: 'linear-gradient(150deg, #030b22 0%, #061233 50%, #0a1d55 100%)' }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div style={{
            position:'absolute', top:'-40%', right:'10%', width:'14%', height:'200%',
            background:'linear-gradient(90deg,transparent,rgba(56,189,248,0.35),rgba(255,255,255,0.55),rgba(56,189,248,0.35),transparent)',
            transform:'rotate(-22deg)', filter:'blur(10px)',
          }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="reveal font-mono text-brand-sky text-xs tracking-[0.3em] mb-6">ABOUT US</div>
          <h1 className="reveal d1 font-heading text-white leading-[0.9] tracking-wide"
            style={{ fontSize: 'clamp(3.5rem, 7vw, 7rem)' }}>
            BUILDING<br /><span className="text-brand-sky">GLOBAL</span><br />LEADERS
          </h1>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-left">
            <div className="font-mono text-brand-blue/40 text-xs tracking-[0.3em] mb-4">THE FOUNDER</div>
            <h2 className="font-heading text-5xl tracking-wider text-brand-navy mb-6">DEVASHISH</h2>
            <div className="space-y-4 text-brand-navy/60 font-body leading-relaxed">
              <p>Devashish is a global business leader with over <strong>27 years of experience</strong> in building and scaling international operations across the USA, Europe, and the Middle East.</p>
              <p>Having navigated the complexities of global trade firsthand, he founded LetsGoGlobal to give Indian businesses the structured systems, real buyer connections, and practical knowledge they need to succeed internationally.</p>
              <p>His approach is rooted in execution over theory — every framework taught has been tested in real business environments across multiple continents.</p>
            </div>
          </div>
          <div className="reveal-right d1">
            <div className="relative border border-brand-navy/10">
              <div className="bg-brand-light aspect-[4/3] flex items-center justify-center">
                <div className="text-center">
                  <div className="font-heading text-9xl text-brand-sky opacity-20">27</div>
                  <div className="font-mono text-xs text-brand-navy/30 tracking-widest">YEARS EXPERIENCE</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-brand-sky/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="reveal text-center mb-16">
            <div className="font-mono text-brand-sky/60 text-xs tracking-[0.3em] mb-4">OUR MISSION</div>
            <h2 className="font-heading text-5xl lg:text-6xl text-white tracking-wider max-w-3xl mx-auto">
              MAKING GLOBAL TRADE ACCESSIBLE FOR EVERY INDIAN BUSINESS
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-px bg-white/10">
            {[
              { label: 'VISION',  text: "To become India's most trusted export enablement partner for SMEs and D2C brands." },
              { label: 'MISSION', text: 'To simplify international trade by providing structured systems, real buyer networks, and hands-on execution support.' },
              { label: 'VALUES',  text: 'Clarity. Execution. Results. We believe in practical action over theoretical knowledge.' },
            ].map((item, i) => (
              <div key={item.label} className={`reveal d${i+1} bg-brand-navy p-10`}>
                <div className="w-8 h-px bg-brand-sky mb-6" />
                <h3 className="font-heading text-2xl tracking-widest text-brand-sky mb-4">{item.label}</h3>
                <p className="font-body text-white/55 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-light text-center">
        <div className="max-w-2xl mx-auto px-6 reveal">
          <h2 className="font-heading text-4xl lg:text-5xl tracking-wider text-brand-navy mb-6">READY TO WORK WITH US?</h2>
          <Link to="/contact"
            className="inline-block bg-brand-navy text-white font-mono text-xs tracking-widest px-10 py-4 hover:bg-brand-sky hover:text-brand-navy transition-all duration-200">
            GET IN TOUCH →
          </Link>
        </div>
      </section>
    </>
  )
}
