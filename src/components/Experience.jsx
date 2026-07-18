// ============================================================
// Experience Component — vertical animated timeline
// ============================================================
import { experiences } from '../data/portfolioData';

function TimelineItem({ exp, index }) {
  const isLeft = index % 2 === 0;

  return (
    <div className={`relative flex items-center gap-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-8`}>
      {/* Content card */}
      <div className={`flex-1 ${isLeft ? 'reveal-left' : 'reveal-right'}`}>
        <div
          className="glass rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300 hover:shadow-card-hover"
          style={{ border: `1px solid ${exp.color}25` }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {exp.role}
              </h3>
              <p className="font-semibold mt-0.5" style={{ color: exp.color, fontFamily: 'Inter, sans-serif' }}>
                {exp.company}
              </p>
            </div>
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0"
              style={{
                background: `${exp.color}18`,
                color: exp.color,
                border: `1px solid ${exp.color}33`,
                fontFamily: 'Manrope, sans-serif',
              }}
            >
              {exp.type}
            </span>
          </div>

          {/* Period */}
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>{exp.period}</p>
          </div>

          {/* Description */}
          <p className="text-gray-400 text-sm leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            {exp.description}
          </p>

          {/* Skill badges */}
          <div className="flex flex-wrap gap-2">
            {exp.skills.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-lg text-xs font-medium"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#9ca3af',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline node (center) */}
      <div className="relative flex-shrink-0 flex flex-col items-center z-10">
        <div
          className="w-5 h-5 rounded-full border-4 transition-all duration-300 group-hover:scale-125"
          style={{ background: exp.color, borderColor: '#09090B', boxShadow: `0 0 16px ${exp.color}80` }}
        />
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Where I've worked
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }} />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central vertical line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 hidden md:block"
            style={{ background: 'linear-gradient(180deg, #3B82F6, #8B5CF6, #06B6D4)' }}
          />

          {/* Mobile line */}
          <div
            className="absolute left-2.5 top-0 bottom-0 w-0.5 md:hidden"
            style={{ background: 'linear-gradient(180deg, #3B82F6, #8B5CF6, #06B6D4)' }}
          />

          {/* Experience items */}
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
