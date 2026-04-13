'use client';

import { useMemo, useRef, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

const PANEL_COUNT = 22;
const Z_SPREAD = 38;
const SIGMA = 2.9;

const PANEL_IMAGES = [
  'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=700&q=80',
  'https://images.unsplash.com/photo-1618220179428-22790b461013?w=700&q=80',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80',
  'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=700&q=80',
  'https://images.unsplash.com/photo-1600566752225-1c0ab7f79d78?w=700&q=80',
  'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=700&q=80',
  'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?w=700&q=80',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=700&q=80',
  'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=700&q=80',
  'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=700&q=80',
  'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700&q=80',
  'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=700&q=80',
  'https://images.unsplash.com/photo-1556909045-f3f4b8c6b0df?w=700&q=80',
  'https://images.unsplash.com/photo-1556909163-ea94141247f3?w=700&q=80',
  'https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=700&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=80',
  'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=700&q=80',
  'https://images.unsplash.com/photo-1600573472553-4a67b798f2b9?w=700&q=80',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=700&q=80',
  'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=700&q=80',
  'https://images.unsplash.com/photo-1600573472554-8090b5e0745e?w=700&q=80',
  'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=700&q=80',
];

const GRADIENT_OVERLAYS = [
  'linear-gradient(135deg, rgba(47,62,52,0.58) 0%, rgba(168,181,162,0.40) 100%)',
  'linear-gradient(135deg, rgba(45,56,47,0.50) 0%, rgba(232,227,217,0.30) 100%)',
  'linear-gradient(135deg, rgba(72,52,38,0.42) 0%, rgba(140,161,132,0.42) 100%)',
  'linear-gradient(135deg, rgba(28,34,30,0.55) 0%, rgba(168,181,162,0.42) 100%)',
];

function Panel({
  index,
  total,
  mouseX,
  mouseY,
}: {
  index: number;
  total: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const t = index / (total - 1);
  const baseZ = (index - (total - 1)) * Z_SPREAD;

  const width = 190 + t * 88;
  const height = 270 + t * 128;
  const opacity = 0.25 + t * 0.75;

  const imageUrl = PANEL_IMAGES[index % PANEL_IMAGES.length];
  const gradient = GRADIENT_OVERLAYS[index % GRADIENT_OVERLAYS.length];

  const waveY = useTransform(mouseX, (mx) => {
    const dist = Math.abs(index - mx);
    const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
    return -influence * 72;
  });

  const scaleY = useTransform(mouseX, (mx) => {
    const dist = Math.abs(index - mx);
    const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
    return 0.38 + influence * 0.62;
  });

  const tiltX = useTransform(mouseY, (my) => 14 + (my - 0.5) * -8);

  return (
    <motion.div
      className="absolute rounded-xl pointer-events-none overflow-hidden"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        translateZ: baseZ,
        y: waveY,
        scaleY,
        rotateX: tiltX,
        transformOrigin: 'bottom center',
        opacity,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: gradient, mixBlendMode: 'multiply' }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.35) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          border: `1px solid rgba(255,255,255,${0.08 + t * 0.18})`,
          boxSizing: 'border-box',
        }}
      />
    </motion.div>
  );
}

export default function StackedPanelsCursorIntereactiveComponent() {
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue((PANEL_COUNT - 1) / 2);
  const rawY = useMotionValue(0.5);

  const mouseX = useSpring(rawX, { stiffness: 140, damping: 26, mass: 0.7 });
  const mouseY = useSpring(rawY, { stiffness: 140, damping: 26, mass: 0.7 });

  const rotY = useTransform(mouseX, [0, PANEL_COUNT - 1], [-49, -34]);
  const rotX = useTransform(mouseY, [0, 1], [21, 12]);

  const indices = useMemo(() => Array.from({ length: PANEL_COUNT }, (_, i) => i), []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const cx = (e.clientX - rect.left) / rect.width;
    const cy = (e.clientY - rect.top) / rect.height;

    rawX.set(cx * (PANEL_COUNT - 1));
    rawY.set(cy);
  }, [rawX, rawY]);

  const handleMouseLeave = useCallback(() => {
    rawX.set((PANEL_COUNT - 1) / 2);
    rawY.set(0.5);
  }, [rawX, rawY]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full flex items-center justify-center select-none"
      style={{ perspective: '940px' }}
    >
      <motion.div
        style={{
          rotateY: rotY,
          rotateX: rotX,
          transformStyle: 'preserve-3d',
          position: 'relative',
          width: 0,
          height: 0,
        }}
      >
        {indices.map((index) => (
          <Panel key={index} index={index} total={PANEL_COUNT} mouseX={mouseX} mouseY={mouseY} />
        ))}
      </motion.div>
    </div>
  );
}
