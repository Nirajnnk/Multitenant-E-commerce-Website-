// ============================================================
// LoadingScreen Component — premium entrance animation
// ============================================================
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setHidden(true), 400);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`loading-screen ${progress === 100 ? 'hidden' : ''}`}
      style={{ transition: progress === 100 ? 'opacity 0.8s ease, visibility 0.8s ease' : '' }}
    >
      {/* Background blobs */}
      <div
        className="absolute w-64 h-64 rounded-full opacity-20 animate-blob"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)', top: '20%', left: '20%' }}
      />
      <div
        className="absolute w-80 h-80 rounded-full opacity-15 animate-blob delay-300"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)', bottom: '20%', right: '20%' }}
      />

      {/* Logo + name */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-white animate-pulse-glow"
          style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}
        >
          NK
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Niraj Nitin Kadam
          </h1>
          <p className="text-sm text-gray-400 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
            Frontend Developer & Java Full Stack Engineer
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-75"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #3B82F6, #8B5CF6, #06B6D4)',
            }}
          />
        </div>
        <p className="text-xs text-gray-500">{progress}%</p>
      </div>
    </div>
  );
}
