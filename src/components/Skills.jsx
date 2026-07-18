// ============================================================
// Skills Component — animated progress bars, category cards
// ============================================================
import { useEffect, useRef, useState } from 'react';
import { skillCategories } from '../data/portfolioData';

// ── Single skill progress bar ─────────────────────────────────
function SkillBar({ name, level, animate }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
          {name}
        </span>
        <span className="text-sm font-bold text-blue-400" style={{ fontFamily: 'Manrope, sans-serif' }}>
          {level}%
        </span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: animate ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

// ── Category card ────────────────────────────────────────────
function CategoryCard({ category, icon, skills }) {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="glass rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300 hover:shadow-card-hover"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}
        >
          {icon}
        </div>
        <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {category}
        </h3>
      </div>

      {/* Skill bars */}
      <div>
        {skills.map(({ name, level }) => (
          <SkillBar key={name} name={name} level={level} animate={animate} />
        ))}
      </div>
    </div>
  );
}

// ── Tool badge (non-progress skills) ──────────────────────────
const TOOL_ICONS = {
  Git: '🔀', GitHub: '🐙', Docker: '🐳', Maven: '📦',
  'VS Code': '💙', IntelliJ: '🧠',
};

export default function Skills() {
  // Split frontend/backend/database from tools
  const mainCategories = skillCategories.filter((c) => c.category !== 'Tools');
  const toolCategory   = skillCategories.find((c) => c.category === 'Tools');

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            What I work with
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }} />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            A collection of technologies and tools I've mastered through projects, internships, and continuous learning.
          </p>
        </div>

        {/* Main skill categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8 reveal">
          {mainCategories.map(({ category, icon, skills }) => (
            <CategoryCard key={category} category={category} icon={icon} skills={skills} />
          ))}
        </div>

        {/* Tools section */}
        {toolCategory && (
          <div className="glass rounded-2xl p-6 sm:p-8 reveal">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}
              >
                {toolCategory.icon}
              </div>
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Tools & Technologies
              </h3>
            </div>

            <div className="flex flex-wrap gap-4">
              {toolCategory.skills.map(({ name, level }) => (
                <div
                  key={name}
                  className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-neon-blue"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                  data-hover
                >
                  <span className="text-lg">{TOOL_ICONS[name] || '⚙️'}</span>
                  <div>
                    <p className="text-sm font-semibold text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {name}
                    </p>
                    <p className="text-[10px] text-blue-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {level}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
