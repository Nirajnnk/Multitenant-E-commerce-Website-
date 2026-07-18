
import { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

const DAYS   = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function pad(n) { return String(n).padStart(2, '0'); }

export default function Footer() {
  const [time, setTime] = useState(new Date());

  // Live clock updated every second
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const day     = DAYS[time.getDay()];
  const date    = `${time.getDate()} ${MONTHS[time.getMonth()]} ${time.getFullYear()}`;
  const hours   = time.getHours();
  const minutes = pad(time.getMinutes());
  const seconds = pad(time.getSeconds());
  const ampm    = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  const timeStr = `${pad(hours12)}:${minutes}:${seconds} ${ampm}`;

  const handleNavClick = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative pt-16 pb-8 overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, #3B82F6, transparent)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* ── Brand ──────────────────────────── */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', fontFamily: 'Poppins, sans-serif' }}
              >
                NK
              </div>
              <span className="text-lg font-extrabold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Niraj Kadam
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Frontend Developer & Java Full Stack Engineer from Kolhapur, Maharashtra.
              Building beautiful, performant, and accessible web experiences.
            </p>
          </div>

          {/* ── Quick Links ─────────────────────── */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => handleNavClick(e, id)}
                  className="text-gray-400 hover:text-blue-400 text-sm capitalize transition-colors animated-underline"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              ))}
            </div>
          </div>

          {/* ── Live Clock ──────────────────────── */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Local Time
            </h4>
            <div
              className="glass rounded-2xl p-5 text-center"
              style={{ border: '1px solid rgba(59,130,246,0.15)' }}
            >
              <p className="text-gray-400 text-xs mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>{day}</p>
              <p className="text-white text-sm font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>{date}</p>
              <p
                className="gradient-text text-3xl font-extrabold tracking-widest"
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                {pad(hours12)}:{minutes}
                <span className="text-xl">:{seconds}</span>
                <span className="text-base ml-1">{ampm}</span>
              </p>
              <p className="text-gray-500 text-xs mt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                IST (UTC+5:30)
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
            © {time.getFullYear()} <span className="text-white font-medium">Niraj Nitin Kadam</span>. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
            Designed & Developed with{' '}
            <span className="text-red-400">❤️</span>{' '}
            using{' '}
            <span className="text-blue-400 font-medium">React</span>
            {' + '}
            <span className="text-cyan-400 font-medium">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
