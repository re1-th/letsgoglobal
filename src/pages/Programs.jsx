import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const programs = [
  {
    num: '01', title: 'First Export Deal Accelerator', target: 'B2C',
    subtitle: 'Go from zero to your first international deal in 12 weeks.',
    features: ['Export readiness assessment','Buyer sourcing systems','Outreach templates','Pricing + negotiation framework','Documentation + execution support'],
    outcome: 'A complete export launch plan with real buyer conversations started.',
    highlight: true,
  },
  {
    num: '02', title: 'Export Capability Accelerator for SMEs', target: 'B2B',
    subtitle: 'Build internal export capability and scale internationally as a business.',
    features: ['Organisation-level export readiness audit','Market entry strategy','Buyer acquisition system','Pricing and negotiation frameworks','Internal export workflows'],
    outcome: 'A structured export roadmap with team alignment and execution readiness.',
    highlight: false,
  },
]

export default function Programs() {
  useScrollAnimation()
  return (
    <>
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
          <div className="reveal font-mono text-brand-sky text-xs tracking-[0.3em] mb-6">PROGRAMS</div>
          <h1 className="reveal d1 font-heading text-white leading-[0.9] tracking-wide"
            style={{ fontSize: 'clamp(3.5rem, 7vw, 7rem)' }}>
            PROGRAMS<br /><span className="text-brand-sky">BUILT FOR</span><br />RESULTS
          </h1>
          <p className="reveal d2 mt-8 text-white/55 font-body text-lg max-w-xl">
            Whether you're an individual entrepreneur or an SME, we have a structured program to take you from zero to global.
          </p>
        </div>
      </section>

      <section className="py-24 bg-brand-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-8">
          {programs.map((prog, i) => (
            <div key={prog.num}
              className={`reveal d${i+1} border flex flex-col ${
                prog.highlight
                  ? 'border-brand-sky bg-brand-navy text-white'
                  : 'border-brand-navy/15 bg-white text-brand-navy'
              }`}>
              <div className="p-8 lg:p-10 flex-1">
                <div className="flex items-start justify-between mb-6">
                  <span className={`font-mono text-xs tracking-widest ${prog.highlight ? 'text-brand-sky' : 'text-brand-navy/35'}`}>{prog.num}</span>
                  <span className={`font-mono text-xs tracking-widest px-3 py-1 border ${
                    prog.highlight ? 'border-brand-sky text-brand-sky' : 'border-brand-navy/25 text-brand-navy/50'
                  }`}>{prog.target}</span>
                </div>
                <h2 className={`font-heading text-3xl lg:text-4xl tracking-wider mb-3 ${prog.highlight ? 'text-white' : 'text-brand-navy'}`}>
                  {prog.title.toUpperCase()}
                </h2>
                <p className={`font-body mb-8 ${prog.highlight ? 'text-white/60' : 'text-brand-navy/55'}`}>{prog.subtitle}</p>
                <div className="mb-8">
                  <div className={`font-mono text-xs tracking-widest mb-4 ${prog.highlight ? 'text-brand-sky' : 'text-brand-navy/40'}`}>WHAT YOU GET</div>
                  <ul className="space-y-3">
                    {prog.features.map(f => (
                      <li key={f} className="flex items-start gap-3">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${prog.highlight ? 'bg-brand-sky' : 'bg-brand-navy/35'}`} />
                        <span className={`font-body text-sm ${prog.highlight ? 'text-white/75' : 'text-brand-navy/65'}`}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`border-t pt-6 ${prog.highlight ? 'border-white/10' : 'border-brand-navy/10'}`}>
                  <div className={`font-mono text-xs tracking-widest mb-2 ${prog.highlight ? 'text-brand-sky' : 'text-brand-navy/40'}`}>OUTCOME</div>
                  <p className={`font-body text-sm leading-relaxed ${prog.highlight ? 'text-white/60' : 'text-brand-navy/55'}`}>{prog.outcome}</p>
                </div>
              </div>
              <div className={`p-6 lg:p-8 border-t ${prog.highlight ? 'border-white/10' : 'border-brand-navy/10'}`}>
                <Link to="/contact"
                  className={`block text-center font-mono text-xs tracking-widest py-4 transition-all duration-200 hover:scale-[1.02] ${
                    prog.highlight
                      ? 'bg-brand-sky text-brand-navy hover:bg-white'
                      : 'bg-brand-navy text-white hover:bg-brand-sky hover:text-brand-navy'
                  }`}>
                  GET IN TOUCH →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-brand-navy text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-heading text-5xl lg:text-6xl text-white tracking-wider reveal mb-4">NOT SURE WHICH PROGRAM?</h2>
          <p className="text-white/50 font-body mb-10 reveal d1">Reach out and we'll help you find the right fit for your business stage.</p>
          <Link to="/contact"
            className="inline-block bg-brand-sky text-brand-navy font-mono text-xs tracking-widest px-10 py-4 hover:bg-white transition-all duration-200 reveal d2">
            TALK TO US →
          </Link>
        </div>
      </section>
    </>
  )
}
