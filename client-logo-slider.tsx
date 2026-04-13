'use client';

import { Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CLIENTS = [
  'Urban Habitat Group',
  'Cape Line Developers',
  'Nexus Interiors',
  'Johannesburg Build Co',
  'Aurum Property Studio',
  'Northpoint Architecture',
  'Vantage Living',
  'Signal Ridge Projects',
];

export function ClientLogoSlider() {
  const looped = [...CLIENTS, ...CLIENTS];

  return (
    <section className="py-12 bg-secondary/20 border-y border-border/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-8">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground text-center block">
          Trusted by architects, developers, and installers
        </span>
      </div>
      <motion.div
        className="flex gap-10 min-w-max px-6"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        {looped.map((client, index) => (
          <div
            key={`${client}-${index}`}
            className="flex items-center gap-3 rounded-full border border-border/20 bg-white/60 px-6 py-3 shadow-sm"
          >
            <Building2 className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-foreground/80 whitespace-nowrap">{client}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
