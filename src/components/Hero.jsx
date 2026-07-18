
import { useState, useEffect, useRef } from 'react';
import { personalInfo, typingRoles, floatingIcons } from '../data/portfolioData';

// ── Typewriter Hook ──────────────────────────────────────────
function useTypewriter(words, speed = 90, pause = 1600) {
  const [displayed, setDisplayed] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting,  setDeleting]  = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), speed);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), speed / 2);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex, words, speed, pause]);

  return displayed;
}

function FloatingIcon({ name, color, style }) {
  return (
    <div
      className="absolute flex flex-col items-center gap-1 animate-float"
      style={style}
      data-hover
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white shadow-lg"
        style={{
          background: `${color}22`,
          border: `1px solid ${color}55`,
          backdropFilter: 'blur(8px)',
          color,
        }}
      >
        {name.slice(0, 2)}
      </div>
      <span className="text-[9px] text-gray-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
        {name}
      </span>
    </div>
  );
}

// Circular positions around the avatar
const ICON_POSITIONS = [
  { top: '-12%',  left: '15%',  delay: '0s'    },
  { top: '5%',    right: '-8%', delay: '0.5s'  },
  { top: '35%',   right: '-14%',delay: '1s'    },
  { bottom: '5%', right: '-8%', delay: '1.5s'  },
  { bottom: '-8%',left: '20%',  delay: '2s'    },
  { bottom: '5%', left: '-10%', delay: '1.2s'  },
  { top: '35%',   left: '-14%', delay: '0.8s'  },
  { top: '5%',    left: '-8%',  delay: '0.3s'  },
];

// ── Hero Component ────────────────────────────────────────────
export default function Hero() {
  const typedText = useTypewriter(typingRoles);
  const [copied, setCopied]     = useState(false);
  const canvasRef = useRef(null);

  // Particle canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59,130,246,${p.alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = 'Niraj_Kadam_Resume.pdf';
    link.click();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addRipple = (e) => {
    const btn    = e.currentTarget;
    const circle = document.createElement('span');
    const rect   = btn.getBoundingClientRect();
    circle.classList.add('ripple-effect');
    circle.style.left = (e.clientX - rect.left) + 'px';
    circle.style.top  = (e.clientY - rect.top)  + 'px';
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15 animate-blob"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            top: '-10%', left: '-10%',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-10 animate-blob delay-300"
          style={{
            background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
            bottom: '-15%', right: '-10%',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute w-[300px] h-[300px] rounded-full opacity-10 animate-blob delay-600"
          style={{
            background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)',
            top: '50%', left: '50%',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* ── LEFT SIDE ────────────────────────── */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-fade-in-up"
              style={{
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.3)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-medium text-blue-300" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Available for Opportunities
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 animate-fade-in-up delay-100"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <span className="text-gray-300">Hi, I'm</span>
              <br />
              <span className="gradient-text">Niraj</span>
              <br />
              <span className="text-white">Nitin Kadam</span>
            </h1>

            {/* Typewriter */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 animate-fade-in-up delay-200 min-h-[2.5rem]">
              <span className="text-xl sm:text-2xl font-semibold text-blue-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {typedText}
              </span>
              <span className="typewriter-cursor" />
            </div>

            {/* Summary */}
            <p
              className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in-up delay-300"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {personalInfo.summary}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 animate-fade-in-up delay-400">
              {/* Download Resume */}
              <button
                onClick={(e) => { addRipple(e); handleDownloadResume(); }}
                className="btn-ripple relative flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-neon-blue"
                style={{
                  background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                  fontFamily: 'Manrope, sans-serif',
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </button>

              {/* Hire Me */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-ripple relative flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-105"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(59,130,246,0.4)',
                  fontFamily: 'Manrope, sans-serif',
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Hire Me
              </a>

              {/* Contact Me */}
              <button
                onClick={handleCopyEmail}
                className="btn-ripple relative flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105"
                style={{
                  background: 'rgba(6,182,212,0.08)',
                  border: '1px solid rgba(6,182,212,0.3)',
                  color: '#06B6D4',
                  fontFamily: 'Manrope, sans-serif',
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {copied ? '✓ Copied!' : 'Contact Me'}
              </button>
            </div>

            {/* Quick stats row */}
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-10 animate-fade-in-up delay-500">
              {[
                { label: 'Projects',       value: '4+' },
                { label: 'Internships',    value: '3'  },
                { label: 'Certifications', value: '6+' },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="text-2xl font-extrabold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {value}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT SIDE — Avatar ──────────────── */}
          <div className="flex-shrink-0 flex items-center justify-center animate-fade-in-right delay-300">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">

              {/* Outer glowing rotating ring */}
              <div
                className="absolute inset-0 rounded-full animate-spin-slow"
                style={{
                  background: 'conic-gradient(from 0deg, #3B82F6, #8B5CF6, #06B6D4, #3B82F6)',
                  padding: '3px',
                }}
              >
                <div className="w-full h-full rounded-full" style={{ background: '#09090B' }} />
              </div>

              {/* Inner counter-rotating ring */}
              <div
                className="absolute inset-3 rounded-full animate-spin-reverse opacity-50"
                style={{
                  background: 'conic-gradient(from 180deg, transparent, #8B5CF6, transparent)',
                  padding: '1px',
                }}
              >
                <div className="w-full h-full rounded-full" style={{ background: '#09090B' }} />
              </div>

              {/* Profile image */}
              <div
                className="absolute inset-4 rounded-full overflow-hidden animate-pulse-glow"
                style={{ border: '2px solid rgba(59,130,246,0.3)' }}
              >
                {/* Profile placeholder — replace src with your image */}
                <div
                  className="w-full h-full flex items-center justify-center text-6xl font-black text-white select-none"
                  style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2d1b69 50%, #0c4a6e 100%)' }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '3rem', lineHeight: 1 }}>NK</span>
                    <span className="text-xs font-normal text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Add your photo
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating tech icons */}
              {floatingIcons.map((icon, i) => (
                <FloatingIcon
                  key={icon.name}
                  name={icon.name}
                  color={icon.color}
                  style={{
                    ...ICON_POSITIONS[i],
                    animationDelay: ICON_POSITIONS[i].delay,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Scroll down indicator ─────────────── */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float opacity-60">
          <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>Scroll down</p>
          <div
            className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
            style={{ border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <div className="w-1.5 h-3 rounded-full bg-blue-400 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
