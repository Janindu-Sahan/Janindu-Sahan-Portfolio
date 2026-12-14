import { useEffect, useRef, useState } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
}

const createFlake = (width: number, height: number): Flake => {
  const radius = 1 + Math.random() * 2.6;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius,
    // Bigger flakes fall faster, which gives a sense of depth
    speed: 14 + radius * 11 + Math.random() * 10,
    drift: 6 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
  };
};

function usePageVisible() {
  const [visible, setVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  return visible;
}

function Snow({ isDark, paused }: { isDark: boolean; paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flakesRef = useRef<Flake[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = performance.now();

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = isDark ? 'rgba(255, 255, 255, 0.75)' : 'rgba(120, 155, 195, 0.6)';
      context.beginPath();
      for (const flake of flakesRef.current) {
        context.moveTo(flake.x + flake.radius, flake.y);
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      }
      context.fill();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      // 80 flakes on phones, up to 150 on wide screens
      const count = Math.min(150, Math.max(80, Math.round(width / 10)));
      const flakes = flakesRef.current;
      flakes.length = Math.min(flakes.length, count);
      while (flakes.length < count) flakes.push(createFlake(width, height));
      draw();
    };

    const animate = (now: number) => {
      // Capped so flakes don't jump after a stall
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;

      for (const flake of flakesRef.current) {
        flake.phase += delta;
        flake.y += flake.speed * delta;
        flake.x += Math.sin(flake.phase) * flake.drift * delta;
        if (flake.y - flake.radius > height) {
          flake.y = -flake.radius;
          flake.x = Math.random() * width;
        }
      }

      draw();
      frame = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!paused) frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [isDark, paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

function Sleigh({ paused }: { paused: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`santa-sky pointer-events-none fixed inset-x-0 top-20 z-40 h-32 overflow-hidden ${paused ? 'santa-paused' : ''}`}
    >
      <div className="santa-flight absolute left-0 top-6 w-36 sm:w-52">
        <svg viewBox="0 0 220 80" className="santa-wave block h-auto w-full">
          {/* Reins */}
          <path d="M70 42 Q110 52 142 40 T190 34" fill="none" stroke="#b08d57" strokeWidth="1.2" />

          {/* Reindeer */}
          {[120, 168].map((x) => (
            <g key={x} transform={`translate(${x} 22)`} fill="#8b5a2b" stroke="#8b5a2b">
              <ellipse cx="14" cy="24" rx="14" ry="8" />
              <path d="M22 20 L30 9" strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="33" cy="9" rx="7" ry="4.5" />
              <path d="M5 29 L-2 42 M11 31 L9 44 M20 31 L26 43 M25 28 L36 37" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M30 5 L26 -6 M27.5 -1 L22 -3 M33 5 L36 -6 M34.5 0 L40 -2" fill="none" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="40" cy="10" r="2.2" fill={x === 168 ? '#ef4444' : '#3f2a14'} stroke="none" />
            </g>
          ))}

          {/* Sack */}
          <path d="M16 40 Q8 20 26 18 L30 12 L34 19 Q46 24 40 42 Z" fill="#3f6b3a" />

          {/* Santa */}
          <path d="M40 46 Q40 28 52 28 Q64 28 64 46 Z" fill="#c62828" />
          <circle cx="53" cy="22" r="8" fill="#f1c7a3" />
          <path d="M46 24 Q53 38 61 24 Q53 29 46 24 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
          <path d="M45 18 Q50 3 62 17 Z" fill="#c62828" />
          <rect x="44" y="16" width="18" height="4" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
          <circle cx="45" cy="9" r="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />

          {/* Sleigh */}
          <path d="M8 36 Q10 60 34 60 L66 60 Q82 58 80 38 Q72 46 60 44 L26 44 Q14 44 8 36 Z" fill="#9f1239" />
          <path d="M26 60 L22 68 M62 60 L66 68" stroke="#d4a017" strokeWidth="2.5" />
          <path d="M8 68 L72 68 Q88 68 86 56" fill="none" stroke="#d4a017" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

export function ChristmasEffects({ isDark }: { isDark: boolean }) {
  const paused = !usePageVisible();

  return (
    <>
      <Snow isDark={isDark} paused={paused} />
      <Sleigh paused={paused} />
    </>
  );
}
