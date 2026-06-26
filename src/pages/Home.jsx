import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

/* ── Data ──────────────────────────────────────────────────────────────────── */
const painPoints = [
  { num: '01', title: "I DON'T KNOW WHERE TO START",        body: "There's too much scattered information and no clear first step." },
  { num: '02', title: "I DON'T HAVE CONTACTS ABROAD",       body: "Without the right network, finding buyers feels impossible." },
  { num: '03', title: 'EXPORTS FEEL TOO COMPLICATED',        body: 'Processes, documentation, and logistics make it seem overwhelming.' },
  { num: '04', title: 'WHAT IF I LOSE MONEY?',               body: 'The fear of risk stops you before you even begin.' },
  { num: '05', title: "I'M NOT SURE WHICH MARKET IS RIGHT",  body: 'Choosing the wrong market leads to wasted time and effort.' },
]

const steps = [
  { n: '01', title: 'Choose the right product',       body: 'Evaluate your strengths against India advantage & demand consistency.' },
  { n: '02', title: 'Identify target markets',        body: 'Pinpoint markets where your product has real demand and growth potential.' },
  { n: '03', title: 'Find and connect with buyers',   body: 'Use proven systems to discover and reach genuine international buyers.' },
  { n: '04', title: 'Optimize pricing & positioning', body: 'Smart positioning helps you control pricing and mitigate competition.' },
  { n: '05', title: 'Handle inquiries & close deals', body: 'Confidently manage conversations and convert interest into actual orders.' },
  { n: '06', title: 'Execute exports smoothly',       body: 'End-to-end guidance for hassle-free shipments and export incentives.' },
]

const diffs = [
  { label: 'SYSTEM DRIVEN',       desc: 'A clear, structured approach — not scattered tips or guesswork.',             icon: 'system'   },
  { label: 'OUTCOME-FOCUSED',     desc: 'Everything designed to drive real export results, not just learning.',        icon: 'target'   },
  { label: 'PRACTICAL EXECUTION', desc: 'Frameworks you can apply immediately to your business.',                      icon: 'tools'    },
  { label: 'BEYOND LEARNING',     desc: 'Ongoing support to move from knowledge to execution.',                        icon: 'arrow'    },
]

const testimonials = [
  { quote: 'Finally, a structured way to understand exports. I had been exploring exports for years but never took action. This program gave me a clear roadmap and helped me start real conversations with international buyers.', name: 'Rahul Mehta', role: 'Manufacturer' },
  { quote: 'What stood out was how actionable everything was. From finding buyers to pricing — every step was simplified and easy to implement.', name: 'Neha Shah', role: 'D2C Brand Owner' },
  { quote: 'We always wanted to go global but lacked clarity. This gave us direction, confidence, and a structured approach to expand internationally.', name: 'Amit Jain', role: 'SME Owner' },
]


/* ── Diff Icons ────────────────────────────────────────────────────────────── */
function DiffIcon({ type }) {
  const s = { stroke: '#38bdf8', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round' }
  const map = {
    system: (
      <svg viewBox="0 0 44 44" fill="none" className="w-11 h-11">
        <rect x="4"  y="4"  width="15" height="15" rx="2" {...s} />
        <rect x="25" y="4"  width="15" height="15" rx="2" {...s} />
        <rect x="4"  y="25" width="15" height="15" rx="2" {...s} />
        <rect x="25" y="25" width="15" height="15" rx="2" {...s} />
        <line x1="19" y1="11.5" x2="25" y2="11.5" {...s} />
        <line x1="22" y1="19"   x2="22" y2="25"   {...s} />
        <line x1="19" y1="32.5" x2="25" y2="32.5" {...s} />
      </svg>
    ),
    target: (
      <svg viewBox="0 0 44 44" fill="none" className="w-11 h-11">
        <circle cx="22" cy="22" r="17" {...s} />
        <circle cx="22" cy="22" r="10" {...s} strokeOpacity="0.6" />
        <circle cx="22" cy="22" r="4"  fill="#38bdf8" />
        <line x1="22" y1="5"  x2="22" y2="9"  {...s} />
        <line x1="22" y1="35" x2="22" y2="39" {...s} />
        <line x1="5"  y1="22" x2="9"  y2="22" {...s} />
        <line x1="35" y1="22" x2="39" y2="22" {...s} />
      </svg>
    ),
    tools: (
      <svg viewBox="0 0 44 44" fill="none" className="w-11 h-11">
        <path d="M 9 35 L 20 24 M 13 8 C 8 13 8 20 13 25 C 18 30 25 30 30 25 C 32 23 33 20 32 16 L 27 21 L 22 19 L 20 14 L 25 9 C 22 8 18 9 13 8 Z" {...s} />
        <circle cx="12" cy="32" r="3" fill="#38bdf8" fillOpacity="0.55" stroke="none" />
      </svg>
    ),
    arrow: (
      <svg viewBox="0 0 44 44" fill="none" className="w-11 h-11">
        <circle cx="22" cy="22" r="17" {...s} strokeOpacity="0.22" />
        <path d="M 9 22 L 32 22" {...s} />
        <path d="M 25 15 L 32 22 L 25 29" {...s} />
        <path d="M 15 30 C 15 35 20 38 22 38" {...s} strokeOpacity="0.4" />
      </svg>
    ),
  }
  return map[type] || null
}

/* ── Stat counter ──────────────────────────────────────────────────────────── */
function StatCard({ value, suffix, label }) {
  const ref = useRef(null)
  const done = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true
        const t0 = performance.now()
        const dur = 1800
        const tick = (now) => {
          const p = Math.min((now - t0) / dur, 1)
          el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * value) + suffix
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [value, suffix])
  return (
    <div className="reveal text-center">
      <div ref={ref} className="font-heading text-6xl lg:text-8xl text-brand-sky leading-none">0{suffix}</div>
      <div className="font-mono text-xs tracking-widest text-white/40 mt-3 max-w-[140px] mx-auto leading-relaxed">{label}</div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════
   HERO  — diagonal light-beam + airplane icon
   ════════════════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section
      className="relative min-h-[92vh] flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #030b22 0%, #061233 40%, #0a1d55 100%)' }}
    >
      {/* Vertical column stripes */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(255,255,255,0.018) 79px, rgba(255,255,255,0.018) 80px)',
      }} />

      {/* Beam — soft outer halo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute animate-beam-pulse" style={{
          top: '-20%', right: '-5%', width: '55%', height: '160%',
          background: 'linear-gradient(270deg, transparent 0%, rgba(14,80,180,0.18) 30%, rgba(56,189,248,0.22) 50%, rgba(14,80,180,0.12) 70%, transparent 100%)',
          transform: 'rotate(-22deg)', transformOrigin: 'top right', filter: 'blur(40px)',
        }} />
      </div>
      {/* Beam — bright mid layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute animate-beam-pulse" style={{
          top: '-40%', right: '8%', width: '18%', height: '200%',
          background: 'linear-gradient(90deg, transparent 0%, rgba(125,211,252,0.55) 35%, rgba(255,255,255,0.85) 50%, rgba(125,211,252,0.55) 65%, transparent 100%)',
          transform: 'rotate(-22deg)', transformOrigin: 'top center', filter: 'blur(8px)',
        }} />
      </div>
      {/* Beam — razor centre line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute" style={{
          top: '-40%', right: '14.5%', width: '3px', height: '200%',
          background: 'linear-gradient(180deg, transparent 0%, transparent 10%, rgba(255,255,255,0.9) 40%, rgba(200,240,255,0.95) 50%, rgba(255,255,255,0.7) 60%, transparent 90%)',
          transform: 'rotate(-22deg)', transformOrigin: 'top center', filter: 'blur(1.5px)',
        }} />
      </div>
      {/* Right ambient glow pool */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{
          position: 'absolute', top: '10%', right: '-10%', width: '50%', height: '80%',
          background: 'radial-gradient(ellipse at 60% 40%, rgba(56,189,248,0.18) 0%, rgba(30,90,200,0.10) 50%, transparent 70%)',
          filter: 'blur(30px)',
        }} />
      </div>

      {/* ── Content grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">

        {/* Left: text */}
        <div>
          <h1
            className="reveal font-heading text-white leading-[0.88] tracking-wide"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7.5rem)' }}
          >
            TAKE YOUR<br />
            BUSINESS<br />
            <span style={{
              background: 'linear-gradient(90deg, #7dd3fc 0%, #ffffff 50%, #bae6fd 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              BEYOND BORDERS
            </span>
          </h1>

          <p className="reveal d1 mt-8 font-body text-white/65 text-lg leading-relaxed max-w-md">
            Build a structured export system, find international buyers, and close your
            first global deal — without guesswork.
          </p>

          <div className="reveal d2 mt-10 flex flex-wrap gap-4">
            <Link to="/contact"
              className="bg-brand-sky text-brand-navy font-mono text-xs tracking-widest px-8 py-4 hover:bg-white transition-all duration-200 hover:scale-105">
              GET IN TOUCH →
            </Link>
            <Link to="/programs"
              className="border border-white/25 text-white font-mono text-xs tracking-widest px-8 py-4 hover:border-brand-sky hover:text-brand-sky transition-all duration-200">
              OUR PROGRAMS
            </Link>
          </div>
        </div>

        {/* Right: airplane PNG */}
        <div className="hidden lg:flex items-center justify-center reveal-right d1">
          <img
            src="/airplane.png"
            alt="Airplane"
            className="w-full max-w-xl select-none"
            style={{ filter: 'drop-shadow(0 0 40px rgba(56,189,248,0.30))' }}
          />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-brand-mist to-transparent pointer-events-none" />
    </section>
  )
}

/* ════════════════════════════════════════════════════════════════════
   HOME PAGE
   ════════════════════════════════════════════════════════════════════ */
export default function Home() {
  useScrollAnimation()
  const [activeT, setActiveT] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActiveT(p => (p + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <Hero />

      {/* ══ ABOUT FOUNDER STRIP ══════════════════════════════════════════ */}
      <section className="bg-white border-b border-brand-navy/8">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">

            {/* Square image */}
            <div className="shrink-0 w-56 md:w-64 lg:w-72 reveal-left">
              <div className="aspect-square overflow-hidden shadow-xl ring-1 ring-brand-navy/10">
                <img
                  src="/founder.jpg"
                  alt="Devashish — Founder, LetsGoGlobal"
                  className="w-full h-full object-cover"
                  onError={e => { e.target.style.display = 'none' }}
                />
              </div>
            </div>

            {/* Content — stacked, left-aligned */}
            <div className="flex flex-col gap-5 text-center md:text-left">
              <div className="reveal font-mono text-xs tracking-[0.3em] text-brand-sky">
                ABOUT THE FOUNDER
              </div>
              <h2 className="reveal d1 font-heading text-5xl lg:text-6xl tracking-wider text-brand-navy leading-none">
                DEVASHISH
              </h2>
              {/* Sky accent line */}
              <div className="reveal d2 w-12 h-px bg-brand-sky mx-auto md:mx-0" />
              <p className="reveal d2 text-brand-navy/60 font-body text-lg leading-relaxed max-w-lg">
                A global business leader with over{' '}
                <strong className="text-brand-navy font-semibold">27 years of experience</strong>{' '}
                in building and scaling international operations across the USA, Europe, and the Middle East.
              </p>
              <div className="reveal d3">
                <Link
                  to="/about"
                  className="inline-block border border-brand-navy text-brand-navy font-mono text-xs tracking-widest px-7 py-3.5 hover:bg-brand-navy hover:text-white transition-all duration-200"
                >
                  ABOUT US →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ PAIN POINTS ══════════════════════════════════════════════════ */}
      {/* Change #3: right-half image fading in from center                */}
      <section className="bg-brand-navy py-24 relative overflow-hidden">

        {/* Right-side image (desktop only) — fades from transparent at center → full opacity at right */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none">
          <img
            src="/pain-points.jpg"
            alt=""
            className="w-full h-full object-cover"
            onError={e => { e.target.style.display = 'none' }}
          />
          {/* Gradient overlay: solid navy at left edge (screen center) → transparent at right */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, #040e2a 0%, rgba(4,14,42,0.75) 25%, rgba(4,14,42,0.25) 65%, transparent 100%)',
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          {/* Title — can run wide */}
          <div className="reveal mb-14">
            <div className="font-mono text-brand-sky text-xs tracking-[0.3em] mb-4">THE CHALLENGE</div>
            <h2 className="font-heading text-5xl lg:text-6xl text-white tracking-wider">
              WHY MOST BUSINESSES<br />NEVER GO GLOBAL
            </h2>
          </div>

          {/* Pain-point rows — constrained to left half on desktop */}
          <div className="space-y-0 lg:max-w-[55%]">
            {painPoints.map((item, i) => (
              <div key={item.num}
                className={`reveal d${i + 1} border-b border-white/10 py-6 flex gap-8 items-start group hover:bg-white/5 transition-colors duration-300 px-4 -mx-4 cursor-default`}>
                <span className="font-mono text-xs text-brand-sky/50 shrink-0 w-8 mt-1">{item.num}</span>
                <div className="flex-1">
                  <h3 className="font-heading text-xl lg:text-2xl text-white tracking-wider group-hover:text-brand-sky transition-colors duration-300">{item.title}</h3>
                  <p className="text-white/45 font-body text-sm mt-1 max-w-lg">{item.body}</p>
                </div>
                <span className="text-brand-sky/0 group-hover:text-brand-sky transition-all duration-300 font-mono text-lg mt-1 hidden sm:block">→</span>
              </div>
            ))}
          </div>

          <div className="mt-12 reveal">
            <Link to="/contact"
              className="inline-block bg-brand-sky text-brand-navy font-mono text-xs tracking-widest px-8 py-4 hover:bg-white transition-all duration-200 hover:scale-105">
              WE CAN HELP →
            </Link>
          </div>
        </div>
      </section>

      {/* ══ STEP-BY-STEP SYSTEM ══════════════════════════════════════════ */}
      {/* Change #4: pumped-up font sizes                                   */}
      <section className="py-24 bg-brand-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="reveal mb-4">
            <div className="font-mono text-brand-blue/50 text-xs tracking-[0.3em] mb-4">THE SOLUTION</div>
            <h2 className="font-heading text-5xl lg:text-6xl text-brand-navy tracking-wider max-w-2xl">
              A PRACTICAL STEP-BY-STEP EXPORT SYSTEM
            </h2>
          </div>
          <p className="text-brand-navy/50 font-body text-lg max-w-xl mb-16 reveal d1">
            At Lets Go Global, we simplify exports into a clear, actionable process.
            No fluff. No theory. Just real-world execution.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-navy/10">
            {steps.map((step, i) => (
              <div key={step.n}
                className={`reveal d${(i % 3) + 1} bg-brand-mist p-8 lg:p-10 hover:bg-brand-navy group transition-all duration-300`}>
                {/* Step number — bigger */}
                <div className="font-mono text-sm tracking-widest text-brand-sky mb-5 group-hover:text-brand-sky/80">{step.n}</div>
                {/* Step title — bigger */}
                <h3 className="font-heading text-2xl lg:text-3xl tracking-wider text-brand-navy group-hover:text-white mb-4 transition-colors leading-tight">
                  {step.title.toUpperCase()}
                </h3>
                {/* Step body — bigger */}
                <p className="font-body text-base text-brand-navy/55 group-hover:text-white/70 leading-relaxed transition-colors">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 reveal">
            <Link to="/programs"
              className="inline-block bg-brand-navy text-white font-mono text-xs tracking-widest px-8 py-4 hover:bg-brand-sky hover:text-brand-navy transition-all duration-200">
              SEE OUR PROGRAMS →
            </Link>
          </div>
        </div>
      </section>

      {/* ══ STATS ════════════════════════════════════════════════════════ */}
      <section className="bg-brand-deep py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="reveal text-center mb-16">
            <div className="font-mono text-brand-sky/60 text-xs tracking-[0.3em] mb-4">BY THE NUMBERS</div>
            <h2 className="font-heading text-4xl lg:text-5xl text-white tracking-wider">BACKED BY NUMBERS</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            <StatCard value={27}  suffix="+" label="YEARS OF GLOBAL EXPERIENCE" />
            <StatCard value={3}   suffix="+" label="MAJOR GLOBAL REGIONS" />
            <StatCard value={20}  suffix="%" label="CONSISTENT BUSINESS GROWTH" />
            <StatCard value={100} suffix="+" label="GLOBAL PARTNERSHIPS & BUYERS" />
          </div>
        </div>
      </section>

      {/* ══ OUR EDGE ═════════════════════════════════════════════════════ */}
      {/* Change #5: icon above each point, larger fonts, centered          */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="reveal mb-16 text-center">
            <div className="font-mono text-brand-blue/50 text-xs tracking-[0.3em] mb-4">OUR EDGE</div>
            <h2 className="font-heading text-5xl lg:text-6xl text-brand-navy tracking-wider">
              WHAT MAKES<br />LETSGOGLOBAL DIFFERENT
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {diffs.map((item, i) => (
              <div key={item.label} className={`reveal d${i + 1} flex flex-col items-center text-center`}>
                {/* Icon */}
                <div className="mb-5 p-3 rounded-full border border-brand-sky/20 bg-white/60">
                  <DiffIcon type={item.icon} />
                </div>
                {/* Accent line */}
                <div className="w-10 h-px bg-brand-sky mb-5" />
                {/* Label — bigger */}
                <h3 className="font-heading text-2xl tracking-widest text-brand-navy mb-3">{item.label}</h3>
                {/* Description — bigger */}
                <p className="font-body text-base text-brand-navy/55 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ═════════════════════════════════════════════════ */}
      {/* Change #6: thicker carousel indicators, larger click area         */}
      <section className="py-24 bg-brand-navy overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="reveal mb-16">
            <div className="font-mono text-brand-sky/60 text-xs tracking-[0.3em] mb-4">CLIENTS</div>
            <h2 className="font-heading text-5xl lg:text-6xl text-white tracking-wider">WHAT OUR CLIENTS SAY</h2>
          </div>

          <div className="relative min-h-[220px]">
            {testimonials.map((t, i) => (
              <div key={i} className={`transition-all duration-700 ${
                i === activeT
                  ? 'opacity-100 translate-y-0 pointer-events-auto relative'
                  : 'opacity-0 translate-y-4 absolute top-0 pointer-events-none'
              }`}>
                <blockquote className="font-body text-xl lg:text-2xl text-white/75 leading-relaxed max-w-3xl italic">
                  "{t.quote}"
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-10 h-px bg-brand-sky" />
                  <div>
                    <div className="font-mono text-xs text-brand-sky tracking-widest">{t.name}</div>
                    <div className="font-mono text-xs text-white/35 tracking-wider">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Indicators — thicker (h-1 = 4px) with generous py for click area */}
            <div className="mt-12 flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveT(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className="py-3 px-0 flex items-center group"
                >
                  <span className={`block rounded-full transition-all duration-300 h-1.5 ${
                    i === activeT
                      ? 'w-14 bg-brand-sky'
                      : 'w-6 bg-white/25 group-hover:bg-white/55 group-hover:w-8'
                  }`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ FINAL CTA ════════════════════════════════════════════════════ */}
      <section className="py-24 overflow-hidden relative"
        style={{ background: 'linear-gradient(135deg, #071535 0%, #0a1d55 50%, #061233 100%)' }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div style={{
            position:'absolute', top:'-30%', right:'15%', width:'12%', height:'160%',
            background:'linear-gradient(90deg,transparent,rgba(56,189,248,0.12),transparent)',
            transform:'rotate(-22deg)', filter:'blur(20px)',
          }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-white tracking-wider reveal"
            style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
            START YOUR<br />GLOBAL JOURNEY
          </h2>
          <p className="mt-6 font-body text-white/55 text-lg max-w-md mx-auto reveal d1">
            Whether you're starting or scaling, our programs help you unlock global opportunities.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center reveal d2">
            <Link to="/contact"
              className="bg-brand-sky text-brand-navy font-mono text-xs tracking-widest px-10 py-4 hover:bg-white transition-all duration-200 hover:scale-105">
              GET IN TOUCH →
            </Link>
            <Link to="/programs"
              className="border border-white/25 text-white font-mono text-xs tracking-widest px-10 py-4 hover:border-brand-sky hover:text-brand-sky transition-all duration-200">
              VIEW PROGRAMS
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
