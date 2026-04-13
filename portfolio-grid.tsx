"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from './lightbox';

const CATEGORIES = ['All', 'Kitchens', 'Cupboards', 'Bespoke'];

const GALLERY_IMAGES = [
  { src: 'pexels-ono-kosuki-5974413.jpg', category: 'Kitchens', title: 'Modular Contemporary' },
  { src: 'pexels-ron-lach-8817849.jpg', category: 'Cupboards', title: 'Master Wardrobe' },
  { src: 'pexels-ron-lach-8820181.jpg', category: 'Kitchens', title: 'Minimalist Oak' },
  { src: 'pexels-shkrabaanthony-5466229.jpg', category: 'Bespoke', title: 'Technical Joinery' },
  { src: 'pexels-thoinamcao-15124970.jpg', category: 'Kitchens', title: 'Urban Matte' },
  { src: 'pexels-tima-miroshnichenko-5059642.jpg', category: 'Bespoke', title: 'Industrial Core' },
  { src: 'pexels-artbovich-6207944.jpg', category: 'Kitchens', title: 'Refined Classic' },
  { src: 'pexels-bozanguzel-12651509.jpg', category: 'Cupboards', title: 'Sleek Storage' },
  { src: 'pexels-curtis-adams-1694007-10827396.jpg', category: 'Kitchens', title: 'Luxe Island' },
  { src: 'pexels-dauphotographer-30907888.jpg', category: 'Bespoke', title: 'Heritage Fitout' },
];

export default function PortfolioGrid() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<{ open: boolean, index: number }>({ open: false, index: 0 });

  const filtered = filter === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <div className="space-y-16">
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              filter === cat 
              ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105' 
              : 'bg-secondary/10 text-muted-foreground hover:bg-secondary/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style Grid */}
      <motion.div 
        layout
        className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((img, i) => (
            <motion.div
              layout
              key={img.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[2.5rem] overflow-hidden group cursor-pointer border border-border/5"
              onClick={() => setLightbox({ open: true, index: i })}
            >
              <img 
                src={`/gallery/${img.src}`} 
                alt={img.title}
                className="w-full h-auto object-cover transition-transform duration-[2000ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-12">
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-2">{img.category}</span>
                 <h3 className="text-white text-2xl font-instrument italic-not uppercase tracking-tighter">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Lightbox 
        isOpen={lightbox.open}
        onClose={() => setLightbox({ ...lightbox, open: false })}
        images={filtered.map(img => img.src)}
        initialIndex={lightbox.index}
      />
    </div>
  );
}
