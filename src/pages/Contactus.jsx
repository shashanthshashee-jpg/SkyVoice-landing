import { useState } from 'react'

const CONTACT_INFO = [
  { icon: '📧', label: 'Email',   value: 'hello@skyvoice.aero',      sub: 'We reply within 24 hours' },
  { icon: '📞', label: 'Phone',   value: '+91 40 6789 0000',          sub: 'Mon–Fri, 9am–6pm IST' },
  { icon: '📍', label: 'Office',  value: 'Hyderabad, Telangana',      sub: 'HITEC City, TS 500081' },
  { icon: '🌐', label: 'Social',  value: '@SkyVoiceAero',             sub: 'Twitter / LinkedIn' },
]

const SUBJECTS = [
  'General Enquiry',
  'Partnership / Airline Onboarding',
  'Technical Support',
  'Press & Media',
  'Other',
]

const RESPONSE_TIMES = [
  { label: 'General enquiries',    time: 'Within 24 hours' },
  { label: 'Technical support',    time: 'Within 4 hours' },
  { label: 'Partnership requests', time: '1–2 business days' },
]

const FAQS = [
  { q: 'Is SkyVoice free to use?',               a: 'Yes — core feedback submission and dashboard features are completely free. Advanced analytics and white-label options are available for enterprise partners.' },
  { q: 'Where is feedback data stored?',          a: 'All data is stored client-side using browser storage. Nothing is sent to external servers without explicit consent, ensuring maximum privacy.' },
  { q: 'Can multiple airlines use the same system?', a: 'Absolutely. SkyVoice supports multi-tenant configurations where each airline sees only their own feedback data.' },
  { q: 'How do I integrate with existing systems?', a: 'We provide a lightweight JSON export feature and are developing API integrations with major airline CRM platforms.' },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-white rounded-xl overflow-hidden mb-3" style={{ border: '1px solid #eeecea' }}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-sm transition-colors duration-200"
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--navy)', fontFamily: 'inherit' }}
      >
        {q}
        <span className="text-xl ml-4 flex-shrink-0 transition-transform duration-200"
          style={{ color: 'var(--gold)', transform: open ? 'rotate(45deg)' : 'none' }}>+</span>
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm leading-relaxed" style={{ color: '#5e5a54' }}>
          {a}
        </div>
      )}
    </div>
  )
}

export default function Contactus() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())                            e.name    = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!form.subject)                                e.subject = 'Please select a subject'
    if (form.message.trim().length < 20)              e.message = 'Message must be at least 20 characters'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    setSubmitted(true)
  }

  const fieldClass = (err) => [
    'w-full px-4 py-3.5 rounded-lg text-sm outline-none transition-all duration-200',
    'font-sans',
    err
      ? 'border-2 border-red-400 bg-red-50'
      : 'border border-gray-200 bg-white focus:border-blue-400',
  ].join(' ')

  return (
    <div style={{ paddingTop: 72 }}>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden px-6 text-center"
        style={{ background: 'linear-gradient(150deg, var(--navy) 0%, #0f2445 60%)', paddingTop: '5rem', paddingBottom: '4rem' }}>
        <div className="absolute pointer-events-none" style={{ bottom: '-80px', right: '-60px', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,144,217,0.1) 0%, transparent 65%)' }} />
        <div className="max-w-xl mx-auto relative">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>Get In Touch</p>
          <h1 className="font-display font-bold text-white mb-5"
            style={{ fontSize: 'clamp(32px, 5.5vw, 56px)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            We'd love to <span style={{ color: 'var(--gold)' }}>hear from you.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.58)', fontSize: 17, lineHeight: 1.8 }}>
            Whether you're an airline exploring a partnership or a passenger with a thought — our inbox is always open.
          </p>
        </div>
      </section>

      {/* ── CONTACT INFO CARDS ── */}
      <section className="px-6 pt-12 pb-0" style={{ background: '#f7f5f0' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {CONTACT_INFO.map((c, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 flex flex-col gap-1.5" style={{ border: '1px solid #eeecea' }}>
              <span className="text-2xl">{c.icon}</span>
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#9a9590' }}>{c.label}</p>
              <p className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{c.value}</p>
              <p className="text-xs" style={{ color: '#9a9590' }}>{c.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FORM + SIDEBAR ── */}
      <section className="py-14 px-6" style={{ background: '#f7f5f0' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 md:p-10" style={{ border: '1px solid #eeecea' }}>
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-5">✈</div>
                <h3 className="font-display font-bold text-2xl mb-3" style={{ color: 'var(--navy)' }}>Message sent!</h3>
                <p className="text-sm leading-relaxed mb-8" style={{ color: '#5e5a54' }}>
                  Thanks for reaching out. Our team will get back to you within one business day.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                  className="px-7 py-3 rounded-lg text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-90"
                  style={{ background: 'var(--navy)', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display font-bold text-2xl mb-1" style={{ color: 'var(--navy)' }}>Send us a message</h2>
                <p className="text-xs mb-7" style={{ color: '#9a9590' }}>All fields are required.</p>

                <div className="flex flex-col gap-5">
                  <div>
                    <label className="block text-xs font-semibold mb-2" style={{ color: 'var(--navy)' }}>Full Name</label>
                    <input className={fieldClass(errors.name)} placeholder="Your name"
                      value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                    {errors.name && <p className="text-xs mt-1.5 text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-2" style={{ color: 'var(--navy)' }}>Email Address</label>
                    <input type="email" className={fieldClass(errors.email)} placeholder="you@example.com"
                      value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    {errors.email && <p className="text-xs mt-1.5 text-red-500">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-2" style={{ color: 'var(--navy)' }}>Subject</label>
                    <select className={fieldClass(errors.subject)}
                      value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
                      <option value="">Select a subject…</option>
                      {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.subject && <p className="text-xs mt-1.5 text-red-500">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-2" style={{ color: 'var(--navy)' }}>Message</label>
                    <textarea className={fieldClass(errors.message)}
                      rows={5} placeholder="Tell us what's on your mind…"
                      style={{ resize: 'vertical' }}
                      value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                    <div className="flex justify-between mt-1.5">
                      {errors.message ? <p className="text-xs text-red-500">{errors.message}</p> : <span />}
                      <p className="text-xs" style={{ color: '#9a9590' }}>{form.message.length} chars</p>
                    </div>
                  </div>

                  <button onClick={handleSubmit}
                    className="w-full py-4 rounded-lg font-semibold text-sm text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                    style={{ background: 'linear-gradient(135deg, var(--navy), var(--navy-light))', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    Send Message ✈
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display font-bold text-2xl mb-3" style={{ color: 'var(--navy)' }}>
                Fly with us, or talk with us.
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: '#5e5a54' }}>
                We work closely with airlines, airports, and aviation consultancies to deploy SkyVoice at scale. If you're exploring how to better understand your passengers, let's talk.
              </p>
            </div>

            {/* Partnership card */}
            <div className="rounded-2xl p-7" style={{ background: 'var(--navy)' }}>
              <h3 className="font-display font-semibold text-lg mb-2" style={{ color: 'var(--gold)' }}>Airline Partnership?</h3>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.58)' }}>
                We offer tailored onboarding, white-labeling, and dedicated account management for airline partners.
              </p>
              <div className="inline-block rounded-lg px-4 py-2 text-xs font-semibold"
                style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.28)', color: 'var(--gold)' }}>
                partnerships@skyvoice.aero
              </div>
            </div>

            {/* Response times */}
            <div className="bg-white rounded-2xl p-7" style={{ border: '1px solid #eeecea' }}>
              <h3 className="font-display font-semibold text-lg mb-4" style={{ color: 'var(--navy)' }}>Response Time</h3>
              {RESPONSE_TIMES.map((r, i) => (
                <div key={i} className="flex justify-between py-3 text-sm" style={{ borderBottom: i < RESPONSE_TIMES.length - 1 ? '1px solid #eeecea' : 'none' }}>
                  <span style={{ color: '#5e5a54' }}>{r.label}</span>
                  <span className="font-semibold" style={{ color: 'var(--navy)' }}>{r.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-6" style={{ background: '#f0ede6' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>FAQ</p>
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(26px, 4vw, 38px)', color: 'var(--navy)', letterSpacing: '-0.02em' }}>
              Common questions
            </h2>
          </div>
          {FAQS.map((item, i) => <FAQItem key={i} q={item.q} a={item.a} />)}
        </div>
      </section>
    </div>
  )
}
