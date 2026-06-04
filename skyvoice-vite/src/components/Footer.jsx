import { Link } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/aboutus', label: 'About Us' },
  { to: '/contactus', label: 'Contact Us' },
]

const FEATURES = ['Feedback Submission', 'Analytics Dashboard', 'Trend Analysis', 'Data Export']

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 no-underline mb-4">
              <div className="flex items-center justify-center text-base rounded-full"
                style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', flexShrink: 0 }}>
                ✈
              </div>
              <span className="font-display text-white font-bold text-lg" style={{ letterSpacing: '-0.02em' }}>
                Sky<span style={{ color: 'var(--gold)' }}>Voice</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)', maxWidth: 220 }}>
              Transforming passenger experiences through intelligent feedback analytics.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              {LINKS.map(l => (
                <Link key={l.to} to={l.to}
                  className="text-sm no-underline transition-colors duration-200 hover:text-yellow-400"
                  style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>
              Features
            </h4>
            <div className="flex flex-col gap-2">
              {FEATURES.map(f => (
                <span key={f} className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>{f}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>
              Contact
            </h4>
            <div className="flex flex-col gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
              <span>📧 hello@skyvoice.aero</span>
              <span>📞 +91 40 6789 0000</span>
              <span>📍 Hyderabad, Telangana</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-8 text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.35)' }}>
          <p>© 2026 SkyVoice Passenger Feedback System. All rights reserved.</p>
          <p>Built for better skies ✈</p>
        </div>
      </div>
    </footer>
  )
}
