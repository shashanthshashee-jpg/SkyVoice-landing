

const VALUES = [
  { icon: '◎', title: 'Transparency',          desc: 'Every piece of data passengers share is handled with clarity and respect — no dark patterns, no hidden agendas.' },
  { icon: '⟡', title: 'Continuous Improvement',desc: 'We build tools that drive progress, not just reports. Every insight should lead to a tangible service change.' },
  { icon: '◈', title: 'Accessibility',          desc: 'Great feedback systems should work for everyone — from frequent flyers to first-time passengers.' },
  { icon: '✦', title: 'Data Integrity',         desc: 'We protect every response. Client-side architecture means passenger data never leaves without consent.' },
]

const MILESTONES = [
  { year: '2021', event: 'Founded in Hyderabad with a mission to modernise airline feedback collection.' },
  { year: '2022', event: 'First 10 airline partners onboarded; 100K feedback entries processed.' },
  { year: '2023', event: 'Launched real-time analytics dashboard and trend detection engine.' },
  { year: '2024', event: 'Reached 47 airline partners across Asia, Europe, and the Americas.' },
  { year: '2026', event: 'Processing 98,000+ monthly feedback entries with 99.9% uptime.' },
]

const METRICS = [
  { label: 'Airlines Served',      val: '47',     color: 'var(--gold)' },
  { label: 'Feedback Entries',     val: '98K+',   color: '#4a90d9' },
  { label: 'Avg Response Time',    val: '< 2min', color: '#5bbf8a' },
  { label: 'Client Satisfaction',  val: '96%',    color: '#d9794a' },
]

export default function Aboutus() {
  return (
    <div style={{ paddingTop: 72 }}>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden px-6 text-center"
        style={{ background: 'linear-gradient(150deg, var(--navy) 0%, #0f2445 60%, #162952 100%)', paddingTop: '5rem', paddingBottom: '4.5rem' }}>
        <div className="absolute pointer-events-none" style={{ top: '-60px', right: '-80px', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 65%)' }} />
        <div className="max-w-2xl mx-auto relative">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>About SkyVoice</p>
          <h1 className="font-display font-bold text-white mb-6"
            style={{ fontSize: 'clamp(34px, 6vw, 62px)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            We believe every <span style={{ color: 'var(--gold)' }}>passenger voice</span> matters.
          </h1>
          <p className="leading-relaxed mx-auto" style={{ color: 'rgba(255,255,255,0.58)', fontSize: 18, maxWidth: 560 }}>
            SkyVoice bridges the gap between airline operations and the passengers they serve — turning scattered feedback into structured, actionable intelligence.
          </p>
        </div>
      </section>

      {/* ── MISSION + METRICS ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>Our Mission</p>
            <h2 className="font-display font-bold mb-5" style={{ fontSize: 'clamp(26px, 4vw, 40px)', color: 'var(--navy)', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Converting raw feedback into meaningful change
            </h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#5e5a54' }}>
              The aviation industry collects vast amounts of passenger feedback — but most of it sits unexamined in spreadsheets or generic survey tools. We built SkyVoice to change that.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: '#5e5a54' }}>
              Our platform transforms unstructured opinions into clear, category-specific ratings with visual dashboards that any team member can read and act on — no data science degree required.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {METRICS.map(m => (
              <div key={m.label} className="rounded-xl p-6" style={{ background: '#f7f5f0', border: '1px solid #eeecea' }}>
                <p className="font-display font-bold mb-1" style={{ fontSize: 34, color: m.color }}>{m.val}</p>
                <p className="text-xs" style={{ color: '#5e5a54' }}>{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20 px-6" style={{ background: '#f7f5f0' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Core Values</p>
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(26px, 4vw, 42px)', color: 'var(--navy)', letterSpacing: '-0.02em' }}>
              Principles we fly by
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 hover-lift" style={{ border: '1px solid #eeecea' }}>
                <span className="text-2xl mb-4 block" style={{ color: 'var(--gold)' }}>{v.icon}</span>
                <h3 className="font-display font-semibold mb-2 text-lg" style={{ color: 'var(--navy)' }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#5e5a54' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ── TIMELINE ── */}
      <section className="py-20 px-6" style={{ background: 'var(--navy)' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Our Journey</p>
            <h2 className="font-display font-bold text-white" style={{ fontSize: 'clamp(26px, 4vw, 42px)', letterSpacing: '-0.02em' }}>
              Five years of flight
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute" style={{ left: 72, top: 0, bottom: 0, width: 1, background: 'rgba(201,168,76,0.22)' }} />
            {MILESTONES.map((m, i) => (
              <div key={i} className="flex gap-7 mb-9 items-start">
                <div className="text-right font-display font-bold flex-shrink-0"
                  style={{ minWidth: 60, fontSize: 15, color: 'var(--gold)', paddingTop: 3 }}>
                  {m.year}
                </div>
                <div className="rounded-full flex-shrink-0 relative z-10 mt-1.5"
                  style={{ width: 14, height: 14, background: 'var(--gold)', border: '3px solid rgba(201,168,76,0.28)' }} />
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', paddingTop: 2 }}>{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
