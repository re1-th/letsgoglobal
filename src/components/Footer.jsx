import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">

      {/* CTA band */}
      <div className="border-t border-brand-sky/20 bg-brand-deep">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-3xl lg:text-4xl tracking-widest text-white">READY TO GO GLOBAL?</h3>
            <p className="text-white/50 font-body mt-1 text-sm">Get started with a customised export strategy.</p>
          </div>
          <Link to="/contact"
            className="bg-brand-sky text-brand-navy font-mono text-xs tracking-widest px-8 py-4 hover:bg-white transition-colors duration-200 whitespace-nowrap">
            GET IN TOUCH →
          </Link>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-brand-sky flex items-center justify-center font-heading text-brand-navy text-lg">G</div>
            <span className="font-heading text-2xl tracking-widest">LETSGOGLOBAL</span>
          </div>
          <p className="text-white/50 text-sm font-body leading-relaxed max-w-sm">
            Helping Indian businesses build structured export systems, find international buyers, and close their first global deal.
          </p>
          <div className="mt-6 flex gap-4">
            {['FACEBOOK', 'INSTAGRAM', 'LINKEDIN'].map((s) => (
              <a key={s} href="#" className="font-mono text-xs text-white/30 hover:text-brand-sky transition-colors">{s}</a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-mono text-xs tracking-widest text-brand-sky mb-4">NAVIGATION</h4>
          <nav className="flex flex-col gap-3">
            {[['/', 'Home'], ['/about', 'About'], ['/programs', 'Our Programs'], ['/contact', 'Get in Touch']].map(([to, label]) => (
              <Link key={to} to={to} className="text-white/50 hover:text-white font-body text-sm transition-colors">{label}</Link>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="font-mono text-xs tracking-widest text-brand-sky mb-4">HEAD OFFICE</h4>
          <div className="flex flex-col gap-2 text-white/50 text-sm font-body">
            <span>India</span>
            <a href="tel:+919810221725" className="hover:text-white transition-colors">+91 98102 21725</a>
            <a href="mailto:connect@letsgoglobal.in" className="hover:text-white transition-colors">connect@letsgoglobal.in</a>
          </div>
          <div className="mt-6">
            <h4 className="font-mono text-xs tracking-widest text-brand-sky mb-3">NEWSLETTER</h4>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="your@email.com"
                className="flex-1 bg-white/10 text-white placeholder-white/20 text-xs font-mono px-3 py-2 outline-none focus:bg-white/15 transition-colors" />
              <button type="submit" className="bg-brand-sky text-brand-navy font-mono text-xs px-3 py-2 hover:bg-white transition-colors">→</button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-mono text-xs text-white/25">© 2035 BY LETSGOGLOBAL</span>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms & Conditions', 'Accessibility'].map((item) => (
              <a key={item} href="#" className="font-mono text-xs text-white/25 hover:text-white/50 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
