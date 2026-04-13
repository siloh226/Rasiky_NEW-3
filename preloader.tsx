"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    // List of critical high-res assets to check
    const criticalAssets = [
      '/gallery/pexels-bozanguzel-12651509.jpg',
      '/gallery/pexels-curtis-adams-1694007-36777502.jpg',
      '/gallery/pexels-ono-kosuki-5974413.jpg',
    ];

    let loadedCount = 0;
    const totalAssets = criticalAssets.length;

    criticalAssets.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        setProgress(Math.floor((loadedCount / totalAssets) * 100));
        if (loadedCount === totalAssets) {
          // Add a small buffer for the hero sequence frames to start preloading
          setTimeout(() => setComplete(true), 1500);
        }
      };
      img.onerror = () => {
         loadedCount++;
         if (loadedCount === totalAssets) setTimeout(() => setComplete(true), 1000);
      };
    });

    // Fallback if loading hangs
    const timer = setTimeout(() => setComplete(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] bg-slate-900 flex flex-col items-center justify-center p-12 overflow-hidden"
        >
          {/* Background Ambience */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(168,181,162,1)_0%,transparent_100%)]" />
          
          <div className="relative flex flex-col items-center">
             {/* Minimalist Architectural Line */}
             <div className="w-48 h-px bg-white/10 relative overflow-hidden mb-8">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="absolute inset-0 bg-primary"
                />
             </div>

             <div className="flex flex-col items-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40 font-mono">Calibrating Perspective</span>
                </div>
                
                {/* Progress Number */}
                <div className="text-[40px] font-instrument text-white/10 italic-not leading-none">
                   {progress}%
                </div>
             </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            className="absolute bottom-12 font-mono text-[8px] text-white/50 tracking-[0.3em] uppercase"
          >
             Loading assets for the experience
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
