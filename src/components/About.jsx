// ============================================================
// About Component — glass card with personal info & stats
// ============================================================
import { personalInfo, aboutStats, languages } from '../data/portfolioData';

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0"
      style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}
    >
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
      <p className="text-white font-semibold mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{value}</p>
    </div>
  </div>
);

export default function About() {
  return (
    <section id="about" className="section-padding relative">

      {/* Background gradient accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 opacity-60"
        style={{ background: 'linear-gradient(90deg, transparent, #3B82F6, #8B5CF6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Get to know me
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* ── Left — Description ─────────────── */}
          <div className="reveal-left">
            {/* Intro card */}
            <div
              className="glass rounded-2xl p-6 sm:p-8 gradient-border"
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black text-white"
                  style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', fontFamily: 'Poppins, sans-serif' }}
                >
                  NK
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Niraj Nitin Kadam
                  </h3>
                  <p className="text-blue-400 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Frontend & Java Full Stack Developer
                  </p>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                I'm a passionate developer from{' '}
                <span className="text-blue-400 font-medium">Kolhapur, Maharashtra</span>, currently
                pursuing my B.Tech in Computer Science Engineering. I love building beautiful,
                performant web applications and solving complex problems with clean, maintainable code.
              </p>

              {/* Info rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoRow icon="📍" label="Location"  value="Kolhapur, Maharashtra" />
                <InfoRow icon="🎓" label="Education" value="B.Tech CSE" />
                <InfoRow icon="⭐" label="CGPA"      value="7.8 / 10" />
                <InfoRow icon="💼" label="Status"    value="Open to Work" />
              </div>

              {/* Languages */}
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 rounded-full text-sm font-medium text-blue-300"
                      style={{
                        background: 'rgba(59,130,246,0.1)',
                        border: '1px solid rgba(59,130,246,0.25)',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Right — Stats + Experience cards ─── */}
          <div className="reveal-right space-y-6">
            {/* Animated stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {aboutStats.map(({ label, value, icon }, i) => (
                <div
                  key={label}
                  className="glass rounded-2xl p-5 group hover:scale-105 transition-all duration-300 text-center"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="text-2xl mb-2">{icon}</div>
                  <p
                    className="text-3xl font-extrabold gradient-text"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {value}
                  </p>
                  <p className="text-xs text-gray-400 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Experience highlights */}
            <div className="glass rounded-2xl p-6">
              <h4 className="text-white font-bold mb-4 flex items-center gap-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                <span className="text-blue-400">💼</span> Experience Highlights
              </h4>
              <div className="space-y-3">
                {[
                  { role: 'Freelance Java Developer', company: 'Zaalima Pvt Company', color: '#3B82F6' },
                  { role: 'Java Fullstack Intern',    company: 'Nexanova Protech',    color: '#8B5CF6' },
                  { role: 'AICTE Java Internship',    company: 'AICTE',               color: '#06B6D4' },
                ].map(({ role, company, color }) => (
                  <div
                    key={role}
                    className="flex items-center gap-3 p-3 rounded-xl group hover:bg-white/5 transition-all"
                  >
                    <div
                      className="w-1.5 h-10 rounded-full flex-shrink-0"
                      style={{ background: color }}
                    />
                    <div>
                      <p className="text-white text-sm font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>{role}</p>
                      <p className="text-gray-400 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>{company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
