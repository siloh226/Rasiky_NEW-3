"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function CanvasSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const overlayY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);

  const aOpacity = useTransform(scrollYProgress, [0.0, 0.02, 0.2, 0.24], [0, 1, 1, 0]);
  const bOpacity = useTransform(scrollYProgress, [0.23, 0.25, 0.45, 0.49], [0, 1, 1, 0]);
  const cOpacity = useTransform(scrollYProgress, [0.48, 0.5, 0.7, 0.74], [0, 1, 1, 0]);
  const dOpacity = useTransform(scrollYProgress, [0.73, 0.75, 0.95, 1.0], [0, 1, 1, 0.4]);

  const aY = useTransform(scrollYProgress, [0, 0.2], [0, -20]);
  const bY = useTransform(scrollYProgress, [0.25, 0.45], [20, -20]);
  const cY = useTransform(scrollYProgress, [0.5, 0.7], [20, -20]);
  const dY = useTransform(scrollYProgress, [0.75, 0.95], [20, -8]);

  return (
    <div ref={containerRef} className="relative h-[340vh] w-full">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.img
          src="/gallery/pexels-curtis-adams-1694007-36777502.jpg"
          alt="Rasiky hero background"
          style={{ scale: bgScale }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <motion.div
          style={{ y: overlayY }}
          className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(255,255,255,0.18),transparent_60%),linear-gradient(180deg,rgba(15,20,18,0.30)_0%,rgba(10,12,11,0.62)_55%,rgba(8,9,8,0.80)_100%)]"
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20" />

        <div className="relative z-10 h-full flex items-center justify-center px-6">
          <motion.div style={{ opacity: aOpacity, y: aY }} className="absolute text-center max-w-4xl">
            <h1 className="text-5xl md:text-[9rem] leading-[0.9] font-heading text-white tracking-tight">RASIKY</h1>
            <p className="mt-6 text-white/90 text-base md:text-2xl">Crafted kitchens and cupboards, built to elevate your home.</p>
          </motion.div>

          <motion.div style={{ opacity: bOpacity, y: bY }} className="absolute text-center max-w-4xl">
            <h2 className="text-4xl md:text-7xl leading-[0.9] font-heading text-white tracking-tight">TRUE CRAFTSMANSHIP</h2>
            <p className="mt-6 text-white/90 text-base md:text-2xl">From raw timber to refined finishes - every detail shaped with skill.</p>
          </motion.div>

          <motion.div style={{ opacity: cOpacity, y: cY }} className="absolute text-center max-w-4xl">
            <h2 className="text-4xl md:text-7xl leading-[0.9] font-heading text-white tracking-tight">MADE TO FIT</h2>
            <p className="mt-6 text-white/90 text-base md:text-2xl">Designed around your space. Built with precision.</p>
          </motion.div>

          <motion.div style={{ opacity: dOpacity, y: dY }} className="absolute text-center max-w-4xl">
            <h2 className="text-4xl md:text-7xl leading-[0.9] font-heading text-white tracking-tight">YOUR DREAM, BUILT</h2>
            <p className="mt-6 text-white/90 text-base md:text-2xl">Let&apos;s create a kitchen you&apos;ll love for years to come.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
