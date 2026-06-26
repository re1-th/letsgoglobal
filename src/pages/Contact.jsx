import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Contact() {
  useScrollAnimation()
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', message:'' })
  const [done, setDone] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); setDone(true) }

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
          <div className="reveal font-mono text-brand-sky text-xs tracking-[0.3em] mb-6">GET IN TOUCH</div>
          <h1 className="reveal d1 font-heading text-white leading-[0.9] tracking-wide"
            style={{ fontSize: 'clamp(3.5rem, 7vw, 7rem)' }}>
            LET'S<br /><span className="text-brand-sky">TALK</span><br />GLOBAL
          </h1>
        </div>
      </section>

      <section className="py-24 bg-brand-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-5 gap-16">

          {/* Info */}
          <div className="lg:col-span-2 reveal-left">
            <div className="font-mono text-brand-blue/40 text-xs tracking-[0.3em] mb-8">CONTACT DETAILS</div>
            <div className="space-y-8">
              <div>
                <div className="font-mono text-xs text-brand-navy/35 tracking-widest mb-2">HEAD OFFICE</div>
                <p className="font-body text-brand-navy font-medium">India</p>
              </div>
              <div>
                <div className="font-mono text-xs text-brand-navy/35 tracking-widest mb-2">PHONE</div>
                <a href="tel:+919810221725" className="font-body text-brand-navy hover:text-brand-sky transition-colors text-lg">+91 98102 21725</a>
              </div>
              <div>
                <div className="font-mono text-xs text-brand-navy/35 tracking-widest mb-2">EMAIL</div>
                <a href="mailto:connect@letsgoglobal.in" className="font-body text-brand-navy hover:text-brand-sky transition-colors">connect@letsgoglobal.in</a>
              </div>
            </div>
            <div className="mt-12 pt-12 border-t border-brand-navy/10">
              <div className="font-mono text-xs text-brand-navy/35 tracking-widest mb-4">FOLLOW US</div>
              <div className="flex flex-col gap-3">
                {['Facebook','Instagram','LinkedIn'].map(s => (
                  <a key={s} href="#" className="font-mono text-xs tracking-widest text-brand-navy/50 hover:text-brand-sky transition-colors">{s.toUpperCase()} →</a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 reveal-right d1">
            {done ? (
              <div className="h-full flex items-center justify-center text-center py-20">
                <div>
                  <div className="w-16 h-px bg-brand-sky mx-auto mb-6" />
                  <h2 className="font-heading text-4xl tracking-wider text-brand-navy mb-4">MESSAGE SENT</h2>
                  <p className="text-brand-navy/55 font-body">Thank you for reaching out. We'll be in touch shortly.</p>
                  <button onClick={() => setDone(false)} className="mt-8 font-mono text-xs tracking-widest text-brand-navy/35 hover:text-brand-navy transition-colors underline">Send another message</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {[['firstName','FIRST NAME',true],['lastName','LAST NAME',false]].map(([name,label,req]) => (
                    <div key={name}>
                      <label className="block font-mono text-xs tracking-widest text-brand-navy/40 mb-2">{label}{req && ' *'}</label>
                      <input type="text" name={name} required={req} value={form[name]} onChange={handleChange}
                        className="w-full border-b-2 border-brand-navy/15 bg-transparent py-3 font-body text-brand-navy outline-none focus:border-brand-sky transition-colors" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest text-brand-navy/40 mb-2">EMAIL *</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange}
                    className="w-full border-b-2 border-brand-navy/15 bg-transparent py-3 font-body text-brand-navy outline-none focus:border-brand-sky transition-colors" />
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest text-brand-navy/40 mb-2">PHONE</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                    className="w-full border-b-2 border-brand-navy/15 bg-transparent py-3 font-body text-brand-navy outline-none focus:border-brand-sky transition-colors" />
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest text-brand-navy/40 mb-2">MESSAGE *</label>
                  <textarea name="message" required rows={5} value={form.message} onChange={handleChange}
                    className="w-full border-b-2 border-brand-navy/15 bg-transparent py-3 font-body text-brand-navy outline-none focus:border-brand-sky transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="bg-brand-navy text-white font-mono text-xs tracking-widest px-10 py-4 hover:bg-brand-sky hover:text-brand-navy transition-all duration-200 hover:scale-105">
                  SEND MESSAGE →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
