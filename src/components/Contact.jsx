// ============================================================
// Contact Component — animated form, social links, copy email
// ============================================================
import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Floating label input
function FloatingInput({ id, label, type = 'text', value, onChange, required }) {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        required={required}
        className="peer w-full px-4 pt-6 pb-3 rounded-xl text-white text-sm outline-none transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
          fontFamily: 'Inter, sans-serif',
          caretColor: '#3B82F6',
        }}
        onFocus={(e) => { e.target.style.borderColor = 'rgba(59,130,246,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; }}
        onBlur={(e)  => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 text-gray-400 text-sm transition-all duration-200
                   peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
                   peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-blue-400
                   peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-xs"
        style={{ fontFamily: 'Inter, sans-serif', pointerEvents: 'none' }}
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({ id, label, value, onChange, required }) {
  return (
    <div className="relative">
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder=" "
        required={required}
        rows={5}
        className="peer w-full px-4 pt-6 pb-3 rounded-xl text-white text-sm outline-none transition-all duration-200 resize-none"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
          fontFamily: 'Inter, sans-serif',
          caretColor: '#3B82F6',
        }}
        onFocus={(e) => { e.target.style.borderColor = 'rgba(59,130,246,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; }}
        onBlur={(e)  => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 text-gray-400 text-sm transition-all duration-200
                   peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
                   peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-blue-400
                   peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-xs"
        style={{ fontFamily: 'Inter, sans-serif', pointerEvents: 'none' }}
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [form,     setForm]     = useState({ name: '', email: '', message: '' });
  const [sent,     setSent]     = useState(false);
  const [sending,  setSending]  = useState(false);
  const [copied,   setCopied]   = useState(false);

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate send (replace with real API call / EmailJS / Formspree)
    await new Promise((r) => setTimeout(r, 1800));
    setSending(false);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addRipple = (e) => {
    const btn = e.currentTarget;
    const circle = document.createElement('span');
    const rect   = btn.getBoundingClientRect();
    circle.classList.add('ripple-effect');
    circle.style.left = (e.clientX - rect.left) + 'px';
    circle.style.top  = (e.clientY - rect.top)  + 'px';
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Let's talk
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }} />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Have a project in mind or looking to hire a frontend developer? I'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* ── Contact Info ───────────────────── */}
          <div className="lg:col-span-2 space-y-6 reveal-left">
            {/* Info cards */}
            {[
              {
                icon: '📧',
                label: 'Email',
                value: personalInfo.email,
                action: copyEmail,
                actionLabel: copied ? '✓ Copied!' : 'Copy',
                color: '#3B82F6',
              },
              {
                icon: '📱',
                label: 'Phone',
                value: personalInfo.phone,
                color: '#8B5CF6',
              },
              {
                icon: '📍',
                label: 'Location',
                value: 'Kolhapur, Maharashtra, India',
                color: '#06B6D4',
              },
            ].map(({ icon, label, value, action, actionLabel, color }) => (
              <div
                key={label}
                className="glass rounded-2xl p-5 flex items-center gap-4 hover:scale-[1.02] transition-all duration-300"
                style={{ border: `1px solid ${color}20` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                >
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    {label}
                  </p>
                  <p className="text-white text-sm font-medium truncate" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {value}
                  </p>
                </div>
                {action && (
                  <button
                    onClick={action}
                    className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-105"
                    style={{
                      background: `${color}20`,
                      color,
                      border: `1px solid ${color}30`,
                      fontFamily: 'Manrope, sans-serif',
                    }}
                  >
                    {actionLabel}
                  </button>
                )}
              </div>
            ))}

            {/* Social links */}
            <div className="glass rounded-2xl p-5">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Connect with me
              </p>
              <div className="flex gap-4">
                {[
                  { icon: <GitHubIcon />,   href: personalInfo.github,   label: 'GitHub',   color: '#fff'     },
                  { icon: <LinkedInIcon />, href: personalInfo.linkedin, label: 'LinkedIn', color: '#0077B5' },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                    href: `mailto:${personalInfo.email}`,
                    label: 'Email',
                    color: '#06B6D4',
                  },
                ].map(({ icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 hover:scale-110"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color,
                    }}
                    title={label}
                  >
                    {icon}
                    <span className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Contact Form ───────────────────── */}
          <div className="lg:col-span-3 reveal-right">
            <div className="glass rounded-2xl p-6 sm:p-8" style={{ border: '1px solid rgba(59,130,246,0.15)' }}>
              <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Send a Message
              </h3>

              {/* Success message */}
              {sent && (
                <div
                  className="mb-6 p-4 rounded-xl flex items-center gap-3"
                  style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}
                >
                  <span className="text-emerald-400 text-xl">✓</span>
                  <p className="text-emerald-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Message sent successfully! I'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FloatingInput
                    id="contact-name"
                    label="Your Name"
                    value={form.name}
                    onChange={handleChange('name')}
                    required
                  />
                  <FloatingInput
                    id="contact-email"
                    label="Your Email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    required
                  />
                </div>

                <FloatingTextarea
                  id="contact-message"
                  label="Your Message"
                  value={form.message}
                  onChange={handleChange('message')}
                  required
                />

                <button
                  type="submit"
                  disabled={sending}
                  onClick={addRipple}
                  className="btn-ripple w-full py-4 rounded-xl text-white font-bold text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-neon-blue disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background: sending ? 'rgba(59,130,246,0.5)' : 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                    fontFamily: 'Manrope, sans-serif',
                  }}
                >
                  {sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
