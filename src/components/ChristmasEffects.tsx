import { useEffect, useRef, useState } from 'react';
import { SantaSleigh } from './SantaSleigh';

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
      className={`santa-sky pointer-events-none fixed inset-x-0 top-20 z-40 h-44 overflow-hidden ${paused ? 'santa-paused' : ''}`}
    >
      <div className="santa-flight absolute left-0 top-6 w-52 sm:w-72">
        <SantaSleigh className="santa-wave block h-auto w-full" />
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
