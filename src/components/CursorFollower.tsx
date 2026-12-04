import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export function CursorFollower() {
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const glowX = useSpring(pointerX, { stiffness: 220, damping: 28, mass: 0.45 });
  const glowY = useSpring(pointerY, { stiffness: 220, damping: 28, mass: 0.45 });
  const trailX = useSpring(glowX, { stiffness: 75, damping: 24, mass: 0.7 });
  const trailY = useSpring(glowY, { stiffness: 75, damping: 24, mass: 0.7 });
  const glowLeft = useTransform(glowX, (value) => value - 28);
  const glowTop = useTransform(glowY, (value) => value - 28);
  const trailLeft = useTransform(trailX, (value) => value - 38);
  const trailTop = useTransform(trailY, (value) => value - 38);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    if (!pointerQuery.matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;

      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setVisible(true);

      const target = event.target;
      setHovering(
        target instanceof Element &&
          target.closest('a, button, input, textarea, select, [role="button"], [data-cursor-hover]') !==
            null,
      );
    };

    const handlePointerLeave = () => setVisible(false);

    window.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [pointerX, pointerY]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="custom-cursor-follower pointer-events-none fixed left-0 top-0 z-[9999] h-[76px] w-[76px] rounded-full blur-md"
        style={{
          x: trailLeft,
          y: trailTop,
          background:
            'radial-gradient(circle, rgba(94, 7, 28, 0.16) 0%, rgba(139, 92, 246, 0.1) 42%, transparent 74%)',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.12 : 1,
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 24 }}
      />
      <motion.div
        aria-hidden="true"
        className="custom-cursor-follower pointer-events-none fixed left-0 top-0 z-[9999] h-14 w-14 rounded-full blur-sm"
        style={{
          x: glowLeft,
          y: glowTop,
          background:
            'radial-gradient(circle, rgba(94, 7, 28, 0.22) 0%, rgba(139, 92, 246, 0.12) 44%, transparent 76%)',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.2 : 1,
        }}
        transition={{ type: 'spring', stiffness: 240, damping: 26 }}
      />
    </>
  );
}
