"use client";

import { useRef, useCallback, useState } from "react";
import { motion, useSpring } from "framer-motion";

const PANEL_COUNT = 21;
const WAVE_SPRING = { stiffness: 160, damping: 22, mass: 0.6 };
const SCENE_SPRING = { stiffness: 80, damping: 22, mass: 1 };
const Z_SPREAD = 42;
const SIGMA = 2.8;

const PANEL_IMAGES = [
  "/gallery/pexels-40037226-7667625.jpg",
  "/gallery/pexels-artbovich-6207944.jpg",
  "/gallery/pexels-bozanguzel-12651509.jpg",
  "/gallery/pexels-cottonbro-5089144.jpg",
  "/gallery/pexels-curtis-adams-1694007-10827396.jpg",
  "/gallery/pexels-curtis-adams-1694007-36777502.jpg",
  "/gallery/pexels-dauphotographer-30907888.jpg",
  "/gallery/pexels-fotografiagmazg-10439748.jpg",
  "/gallery/pexels-imadclicks-34623005.jpg",
  "/gallery/pexels-laurie-sickles-1682814-7361221.jpg",
  "/gallery/pexels-mateusz-pielech-1032276948-20348123.jpg",
  "/gallery/pexels-mustata-silva-102497380-12415139.jpg",
  "/gallery/pexels-ono-kosuki-5974392.jpg",
  "/gallery/pexels-ono-kosuki-5974409.jpg",
  "/gallery/pexels-ono-kosuki-5974413.jpg",
  "/gallery/pexels-ron-lach-8817849.jpg",
  "/gallery/pexels-ron-lach-8820181.jpg",
  "/gallery/pexels-shkrabaanthony-5466229.jpg",
  "/gallery/pexels-the-ghazi-2152398165-32269126.jpg",
  "/gallery/pexels-thoinamcao-15124970.jpg",
  "/gallery/pexels-tima-miroshnichenko-5059642.jpg",
];

const GRADIENT_OVERLAYS = [
  "linear-gradient(135deg, rgba(47,62,52,0.4) 0%, rgba(168,181,162,0.3) 100%)",
  "linear-gradient(135deg, rgba(168,181,162,0.4) 0%, rgba(232,227,217,0.3) 100%)",
];

function Panel({
  index,
  total,
  waveY,
  scaleY,
}: {
  index: number;
  total: number;
  waveY: any;
  scaleY: any;
}) {
  const t = index / (total - 1);
  const baseZ = (index - (total - 1)) * Z_SPREAD;

  const w = 200 + t * 80;
  const h = 280 + t * 120;

  const opacity = 0.25 + t * 0.75;
  const imageUrl = PANEL_IMAGES[index % PANEL_IMAGES.length];
  const gradient = GRADIENT_OVERLAYS[index % GRADIENT_OVERLAYS.length];

  return (
    <motion.div
      className="absolute rounded-2xl pointer-events-none overflow-hidden border border-white/5"
      style={{
        width: w,
        height: h,
        marginLeft: -w / 2,
        marginTop: -h / 2,
        translateZ: baseZ,
        y: waveY,
        scaleY,
        transformOrigin: "bottom center",
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: gradient,
          mixBlendMode: "multiply",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </motion.div>
  );
}

export default function StackedPanels() {
  const containerRef = useRef<HTMLDivElement>(null);

  const waveYSprings = Array.from({ length: PANEL_COUNT }, () =>
    useSpring(0, WAVE_SPRING)
  );

  const scaleYSprings = Array.from({ length: PANEL_COUNT }, () =>
    useSpring(1, WAVE_SPRING)
  );

  const rotY = useSpring(-42, SCENE_SPRING);
  const rotX = useSpring(18, SCENE_SPRING);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const cx = (e.clientX - rect.left) / rect.width;
      const cy = (e.clientY - rect.top) / rect.height;

      // Adjust rotation to account for split-screen offset
      rotY.set(-42 + (cx - 0.7) * 20);
      rotX.set(18 + (cy - 0.5) * -15);

      const cursorCardPos = (cx * 1.5 - 0.5) * (PANEL_COUNT - 1);

      waveYSprings.forEach((spring, i) => {
        const dist = Math.abs(i - cursorCardPos);
        const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
        spring.set(-influence * 70);
      });

      scaleYSprings.forEach((spring, i) => {
        const dist = Math.abs(i - cursorCardPos);
        const influence = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
        spring.set(0.35 + influence * 0.65);
      });
    },
    [rotY, rotX, waveYSprings, scaleYSprings]
  );

  const handleMouseLeave = useCallback(() => {
    rotY.set(-42);
    rotX.set(18);
    waveYSprings.forEach((s) => s.set(0));
    scaleYSprings.forEach((s) => s.set(1));
  }, [rotY, rotX, waveYSprings, scaleYSprings]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[90vh] grid lg:grid-cols-[1fr_2fr] items-center px-12 md:px-24 overflow-hidden bg-background"
    >
      <div className="relative z-50 pointer-events-none">
         <motion.div 
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
         >
           <span className="text-[12px] font-black uppercase tracking-[0.5em] text-primary/60 mb-8 block font-mono">The Art of Selection</span>
           <h2 className="text-6xl md:text-9xl font-heading font-medium tracking-tighter leading-[0.85] mb-8 text-foreground">
             CRAFTING <br/> TEXTURE<span className="text-primary">.</span>
           </h2>
           <p className="max-w-md text-muted-foreground font-medium text-lg leading-relaxed italic-not">
             Hand-picked materials, architectural finishes, and the tactile beauty of natural grain.
           </p>
         </motion.div>
      </div>

      <div className="relative h-full flex items-center justify-center" style={{ perspective: "1000px" }}>
        <motion.div
          style={{
            rotateY: rotY,
            rotateX: rotX,
            transformStyle: "preserve-3d",
            position: "relative",
            width: 0,
            height: 0,
          }}
        >
          {Array.from({ length: PANEL_COUNT }).map((_, i) => (
            <Panel
              key={i}
              index={i}
              total={PANEL_COUNT}
              waveY={waveYSprings[i]}
              scaleY={scaleYSprings[i]}
            />
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-40 pointer-events-none" />
    </div>
  );
}
