// ============================================================
// Certificates Component — grid of attractive cert cards
// ============================================================
import { certificates } from '../data/portfolioData';

function CertCard({ cert }) {
  return (
    <div
      className="glass rounded-2xl p-6 group hover:scale-[1.03] transition-all duration-300 hover:shadow-card-hover relative overflow-hidden"
      style={{ border: `1px solid ${cert.color}20` }}
      data-hover
    >
      {/* Gradient top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ background: cert.color }}
      />

      {/* Shimmer on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${cert.color}10, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
          style={{
            background: `${cert.color}15`,
            border: `1px solid ${cert.color}30`,
          }}
        >
          {cert.icon}
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white mb-1 leading-snug" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {cert.title}
        </h3>

        {/* Issuer */}
        <p className="text-sm font-semibold mb-1" style={{ color: cert.color, fontFamily: 'Inter, sans-serif' }}>
          {cert.issuer}
        </p>

        {/* Year */}
        <p className="text-xs text-gray-500 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
          {cert.year}
        </p>

        {/* Description */}
        <p className="text-gray-400 text-xs leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
          {cert.description}
        </p>

        {/* Verified badge */}
        <div className="flex items-center gap-1.5 mt-4">
          <svg className="w-3.5 h-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
          </svg>
          <span className="text-xs text-emerald-400 font-medium" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Verified Certificate
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" className="section-padding relative">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            My Credentials
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Certific<span className="gradient-text">ations</span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }} />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Industry-recognized certifications that validate my expertise across Java, Full Stack, Database, and Security domains.
          </p>
        </div>

        {/* Certificates grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
          {certificates.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
