import { Link } from 'react-router-dom'

const STATS = [
  { value: '98K+', label: 'Feedback Collected' },
  { value: '47',   label: 'Airlines Onboard' },
  { value: '4.8★', label: 'Avg Platform Rating' },
  { value: '99.9%',label: 'Uptime Reliability' },
]

const FEATURES = [
  { icon: '✦', title: 'Multi-Category Ratings',    desc: 'Capture passenger sentiment across cabin crew, food, cleanliness, and punctuality in one structured form.', color: '#c9a84c' },
  { icon: '◈', title: 'Live Analytics Dashboard',  desc: 'Real-time charts and trend lines give teams instant visibility into what passengers care about most.', color: '#4a90d9' },
  { icon: '⬡', title: 'Smart Filtering & Sorting', desc: 'Drill down by route, date, or rating. Surface the signal from the noise without complex queries.', color: '#5bbf8a' },
  { icon: '◉', title: 'Client-Side Storage',       desc: 'No backend complexity. All data persists in the browser — secure, fast, and ready to export anytime.', color: '#d9794a' },
]

const STEPS = [
  { step: '01', title: 'Passenger Submits',   desc: 'Passengers rate their experience across key categories and add optional comments after their flight.' },
  { step: '02', title: 'Data Is Structured',  desc: 'Responses are instantly organised, timestamped, and stored — ready for analysis without any manual work.' },
  { step: '03', title: 'Insights Drive Action', desc: 'Teams view dashboards, spot trends, and take targeted action to improve the areas that matter most.' },
]

const TESTIMONIALS = [
  { quote: 'SkyVoice transformed how we act on passenger data. We reduced complaint resolution time by 40%.', author: 'Priya Sharma',  role: 'Head of CX, AeroIndia',    initials: 'PS', color: '#c9a84c' },
  { quote: 'The dashboard is incredibly intuitive. Our team adopted it within a day — no training needed.',  author: 'Marcus Chen',   role: 'Operations Director, PacificAir', initials: 'MC', color: '#4a90d9' },
  { quote: 'Finally a feedback tool that converts raw data into actual service improvements.',               author: 'Ananya Reddy',  role: 'Quality Manager, SkyRoutes', initials: 'AR', color: '#5bbf8a' },
]

export default function Home() {
  return (
    <div>

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, var(--navy) 0%, #0e2244 55%, #162952 100%)',
          paddingTop: 120, paddingBottom: 80, paddingLeft: '1.5rem', paddingRight: '1.5rem',
        }}
      >
        {/* Decorative orbs */}
        <div className="absolute pointer-events-none" style={{ top: '12%', right: '6%', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.11) 0%, transparent 70%)' }} />
        <div className="absolute pointer-events-none" style={{ bottom: '8%', left: '3%', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,144,217,0.09) 0%, transparent 70%)' }} />
        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

        <div className="max-w-6xl mx-auto w-full relative">
          <div className="max-w-2xl animate-fade-up">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-7 text-sm font-medium"
              style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.28)', color: 'var(--gold)', letterSpacing: '0.04em' }}>
              <span className="inline-block rounded-full" style={{ width: 8, height: 8, background: 'var(--gold)' }} />
              Passenger Experience Intelligence
            </div>

            <h1 className="font-display font-bold text-white leading-tight mb-7"
              style={{ fontSize: 'clamp(42px, 7vw, 76px)', letterSpacing: '-0.03em', lineHeight: 1.07 }}>
              Every flight story<br />
              <span style={{ color: 'var(--gold)' }}>deserves to be heard.</span>
            </h1>

            <p className="leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.62)', fontSize: 'clamp(16px, 2vw, 19px)', maxWidth: 560 }}>
              SkyVoice is a modern passenger feedback platform that turns scattered opinions into structured insights — helping airlines improve with every flight.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/contactus"
                className="px-8 py-4 rounded font-semibold text-base no-underline transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: 'var(--navy)' }}>
                Submit Your Feedback ✈
              </Link>
              <Link to="/aboutus"
                className="px-8 py-4 rounded font-medium text-base text-white no-underline transition-all duration-200 hover:bg-white/10"
                style={{ border: '1px solid rgba(255,255,255,0.22)' }}>
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(201,168,76,0.15)', borderBottom: '1px solid rgba(201,168,76,0.15)', padding: '2.5rem 1.5rem' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(s => (
            <div key={s.label}>
              <p className="font-display font-bold" style={{ fontSize: 36, color: 'var(--gold)', letterSpacing: '-0.02em' }}>{s.value}</p>
              <p className="text-xs mt-1 tracking-wide" style={{ color: 'rgba(255,255,255,0.5)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 px-6" style={{ background: '#f7f5f0' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Platform Capabilities</p>
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(30px, 5vw, 50px)', color: 'var(--navy)', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              Built for aviation.<br />Designed for humans.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 hover-lift cursor-default" style={{ border: '1px solid #eeecea' }}>
                <div className="flex items-center justify-center rounded-xl mb-5 text-xl"
                  style={{ width: 52, height: 52, background: `${f.color}18`, color: f.color }}>
                  {f.icon}
                </div>
                <h3 className="font-display font-semibold mb-3 text-lg" style={{ color: 'var(--navy)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#5e5a54' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6" style={{ background: 'var(--navy)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>How It Works</p>
            <h2 className="font-display font-bold text-white" style={{ fontSize: 'clamp(28px, 5vw, 46px)', letterSpacing: '-0.02em' }}>
              Three steps to better service
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map(s => (
              <div key={s.step} className="text-center px-4 py-6">
                <p className="font-display font-bold mb-4" style={{ fontSize: 64, color: 'rgba(201,168,76,0.14)', lineHeight: 1 }}>{s.step}</p>
                <h3 className="font-display font-semibold text-white text-xl mb-3">{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.52)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6" style={{ background: '#f0ede6' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Testimonials</p>
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(26px, 4vw, 42px)', color: 'var(--navy)', letterSpacing: '-0.02em' }}>
              Trusted by aviation teams
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8" style={{ border: '1px solid #eeecea' }}>
                <p className="text-sm leading-relaxed italic mb-6" style={{ color: '#5e5a54' }}>"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center rounded-full text-xs font-bold flex-shrink-0"
                    style={{ width: 42, height: 42, background: `${t.color}1a`, border: `2px solid ${t.color}4d`, color: t.color }}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{t.author}</p>
                    <p className="text-xs" style={{ color: '#9a9590' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-center"
        style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #1a3a6b 100%)' }}>
        <div className="max-w-xl mx-auto">
          <h2 className="font-display font-bold text-white mb-5"
            style={{ fontSize: 'clamp(28px, 5vw, 50px)', letterSpacing: '-0.02em' }}>
            Ready to elevate the passenger experience?
          </h2>
          <p className="mb-10 leading-relaxed" style={{ color: 'rgba(255,255,255,0.58)', fontSize: 17 }}>
            Start collecting structured feedback today and watch your service quality take flight.
          </p>
          <Link to="/contactus"
            className="inline-block px-12 py-5 rounded font-semibold text-base no-underline transition-transform duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: 'var(--navy)' }}>
            Get Started — It's Free
          </Link>
        </div>
      </section>
    </div>
  )
}
