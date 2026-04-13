"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface LightboxProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export default function Lightbox({ images, isOpen, onClose, initialIndex = 0 }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setIndex(initialIndex);
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen, initialIndex]);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-4 md:p-12"
        >
          {/* Close Button - MASSIVE HITBOX */}
          <button 
            onClick={onClose}
            className="absolute top-0 right-0 p-12 z-[110] group"
            aria-label="Close Lightbox"
          >
            <div className="bg-white/5 group-hover:bg-white/10 group-active:scale-95 transition-all p-5 rounded-full backdrop-blur-md border border-white/10">
              <X className="w-8 h-8 text-white/70 group-hover:text-white" />
            </div>
          </button>

          {/* Counters - Centered at top */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 text-white/50 font-mono text-[10px] tracking-[0.4em] uppercase bg-white/5 px-6 py-2 rounded-full border border-white/5">
             <span className="text-primary">{String(index + 1).padStart(2, '0')}</span> / {String(images.length).padStart(2, '0')}
          </div>

          <div className="relative w-full h-full flex items-center justify-center">
             {/* Main Image */}
             <AnimatePresence mode="wait">
               <motion.img 
                 key={index}
                 initial={{ opacity: 0, scale: 0.95, x: 20 }}
                 animate={{ opacity: 1, scale: 1, x: 0 }}
                 exit={{ opacity: 0, scale: 1.05, x: -20 }}
                 transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                 src={`/gallery/${images[index]}`}
                 className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-lg"
                 alt="Enlarged Gallery"
               />
             </AnimatePresence>

             {/* Navigation */}
             <button 
               onClick={prev}
               className="absolute left-0 text-white/20 hover:text-white transition-colors p-6"
             >
               <ChevronLeft className="w-12 h-12" />
             </button>
             <button 
               onClick={next}
               className="absolute right-0 text-white/20 hover:text-white transition-colors p-6"
             >
               <ChevronRight className="w-12 h-12" />
             </button>
          </div>

          {/* Filmstrip / Thumbnails */}
          <div className="absolute bottom-12 left-0 w-full flex justify-center gap-4 px-12 overflow-x-auto no-scrollbar">
             {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-300 ${i === index ? 'border-primary opacity-100 scale-110' : 'border-transparent opacity-30 hover:opacity-60'}`}
                >
                  <img src={`/gallery/${img}`} className="w-full h-full object-cover" alt="Thumb" />
                </button>
             ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
