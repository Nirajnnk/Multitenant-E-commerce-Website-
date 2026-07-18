// ============================================================
// Education Component — styled timeline cards
// ============================================================
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-4xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Academic Background
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }} />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-0.5"
            style={{ background: 'linear-gradient(180deg, #3B82F6, #8B5CF6, #06B6D4)' }}
          />

          {education.map((edu, i) => (
            <div
              key={edu.id}
              className={`relative flex gap-6 sm:gap-0 mb-10 ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div
                className={`flex-1 ml-16 sm:ml-0 ${
                  i % 2 === 0
                    ? 'sm:pr-12 sm:text-right reveal-left'
                    : 'sm:pl-12 sm:text-left reveal-right'
                }`}
              >
                <div
                  className="glass rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300"
                  style={{ border: `1px solid ${edu.color}25` }}
                >
                  <div className="text-3xl mb-3">{edu.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {edu.degree}
                  </h3>
                  <p className="font-semibold mb-1" style={{ color: edu.color, fontFamily: 'Inter, sans-serif' }}>
                    {edu.institution}
                  </p>
                  <p className="text-xs text-gray-400 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {edu.period}
                  </p>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3"
                    style={{
                      background: `${edu.color}18`,
                      color: edu.color,
                      border: `1px solid ${edu.color}33`,
                      fontFamily: 'Manrope, sans-serif',
                    }}
                  >
                    {edu.grade}
                  </span>
                  <p className="text-gray-400 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {edu.description}
                  </p>
                </div>
              </div>

              {/* Timeline node */}
              <div
                className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 w-5 h-5 rounded-full flex-shrink-0"
                style={{
                  top: '28px',
                  background: edu.color,
                  border: '4px solid #09090B',
                  boxShadow: `0 0 16px ${edu.color}80`,
                }}
              />

              {/* Spacer */}
              <div className="hidden sm:block flex-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
