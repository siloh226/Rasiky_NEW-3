'use client';

import React, { forwardRef } from 'react';

const StickyScroll = forwardRef<HTMLElement>((_props, ref) => {
  const images = [
    '/gallery/pexels-40037226-7667625.jpg',
    '/gallery/pexels-artbovich-6207944.jpg',
    '/gallery/pexels-bozanguzel-12651509.jpg',
    '/gallery/pexels-cottonbro-5089144.jpg',
    '/gallery/pexels-curtis-adams-1694007-10827396.jpg',
    '/gallery/pexels-curtis-adams-1694007-36777502.jpg',
    '/gallery/pexels-dauphotographer-30907888.jpg',
    '/gallery/pexels-fotografiagmazg-10439748.jpg',
    '/gallery/pexels-imadclicks-34623005.jpg',
    '/gallery/pexels-laurie-sickles-1682814-7361221.jpg',
    '/gallery/pexels-mateusz-pielech-1032276948-20348123.jpg',
    '/gallery/pexels-mustata-silva-102497380-12415139.jpg',
    '/gallery/pexels-ono-kosuki-5974392.jpg',
    '/gallery/pexels-ono-kosuki-5974409.jpg',
    '/gallery/pexels-ono-kosuki-5974413.jpg',
  ];

  return (
    <main className="bg-background select-none" ref={ref}>
      <section className="text-foreground min-h-[70vh] md:h-screen w-full bg-background grid place-content-center sticky top-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

        <div className="relative text-center space-y-6 px-6 max-w-3xl">
          <span className="text-[11px] font-black uppercase tracking-[0.5em] text-primary/70 block">Project Exhibition</span>
          <h2 className="text-4xl md:text-7xl font-heading font-medium tracking-tight leading-[0.9]">
            Craftsmanship in layers
          </h2>
          <p className="text-muted-foreground font-medium text-base md:text-lg leading-relaxed">
            Scroll through installation views, joinery details, and finished interiors from our recent projects.
          </p>
        </div>
      </section>

      <section className="relative z-10 w-full bg-background py-8 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-12 pb-16 md:pb-24">
          <div className="grid gap-4 md:col-span-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <figure key={i} className="w-full relative group overflow-hidden rounded-3xl">
                <img
                  src={images[i]}
                  alt={`Fitout ${i + 1}`}
                  className="transition-transform duration-1000 w-full h-[38vh] md:h-[50vh] object-cover group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </figure>
            ))}
          </div>

          <div className="hidden md:grid sticky top-0 h-screen w-full md:col-span-4 gap-4 grid-rows-3 py-4">
            {[5, 6, 7].map((i) => (
              <figure key={i} className="w-full h-full relative group overflow-hidden rounded-3xl">
                <img
                  src={images[i]}
                  alt={`Highlight ${i + 1}`}
                  className="transition-transform duration-1000 h-full w-full object-cover group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
              </figure>
            ))}
          </div>

          <div className="grid gap-4 md:col-span-4">
            {[8, 9, 10, 11, 12].map((i) => (
              <figure key={i} className="w-full relative group overflow-hidden rounded-3xl">
                <img
                  src={images[i]}
                  alt={`Detail ${i + 1}`}
                  className="transition-transform duration-1000 w-full h-[38vh] md:h-[50vh] object-cover group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
});

StickyScroll.displayName = 'StickyScroll';

export default StickyScroll;
