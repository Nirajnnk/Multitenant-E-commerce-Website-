// ============================================================
// App.jsx — Main application assembler
// All components wired together with effects
// ============================================================
import { useEffect, useState } from 'react';

// Effects
import LoadingScreen  from './components/Effects/LoadingScreen';
import MouseFollower  from './components/Effects/MouseFollower';

// Layout components
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Skills       from './components/Skills';
import Experience   from './components/Experience';
import Projects     from './components/Projects';
import Education    from './components/Education';
import Certificates from './components/Certificates';
import Contact      from './components/Contact';
import Footer       from './components/Footer';

// Scroll reveal hook
import { useScrollReveal } from './hooks/useScrollReveal';

// ── Section Divider ───────────────────────────────────────────
const SectionDivider = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="section-divider" />
  </div>
);

// ── Background Blobs ─────────────────────────────────────────
function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      <div
        className="absolute w-[800px] h-[800px] opacity-[0.04] animate-blob"
        style={{
          background: 'radial-gradient(circle, #3B82F6, transparent)',
          top: '10%', left: '-20%',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] opacity-[0.04] animate-blob delay-400"
        style={{
          background: 'radial-gradient(circle, #8B5CF6, transparent)',
          top: '50%', right: '-15%',
          filter: 'blur(70px)',
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] opacity-[0.03] animate-blob delay-800"
        style={{
          background: 'radial-gradient(circle, #06B6D4, transparent)',
          bottom: '10%', left: '30%',
          filter: 'blur(80px)',
        }}
      />
    </div>
  );
}

// ── Scroll Progress Indicator ────────────────────────────────
function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const update = () => {
      if (!bar) return;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${(window.scrollY / total) * 100}%`;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return <div id="scroll-progress" />;
}

// ── Back to Top Button ───────────────────────────────────────
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      onClick={scrollTop}
      aria-label="Back to top"
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-500 hover:scale-110 hover:shadow-neon-blue"
      style={{
        background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
        opacity: visible ? 1 : 0,
        transform: `${visible ? 'translateY(0)' : 'translateY(20px)'}`,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}

// ── Main App ─────────────────────────────────────────────────
export default function App() {
  // Initialize scroll reveal observer
  useScrollReveal();

  return (
    <>
      {/* Loading screen — fades out after 2s */}
      <LoadingScreen />

      {/* Custom cursor */}
      <MouseFollower />

      {/* Scroll progress bar at top */}
      <ScrollProgress />

      {/* Ambient background blobs */}
      <BackgroundBlobs />

      {/* Sticky navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Education />
        <SectionDivider />
        <Certificates />
        <SectionDivider />
        <Contact />
      </main>

      <Footer />

      {/* Back to top button */}
      <BackToTop />
    </>
  );
}
