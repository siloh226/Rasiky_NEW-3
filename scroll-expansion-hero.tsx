'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef, type ReactNode } from 'react';

interface ScrollExpandMediaProps {
  mediaType?: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = 'image',
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  children,
}: ScrollExpandMediaProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const mediaWidth = useTransform(scrollYProgress, [0, 0.7, 1], ['62vw', '94vw', '100vw']);
  const mediaHeight = useTransform(scrollYProgress, [0, 0.7, 1], ['54vh', '82vh', '100vh']);
  const contentOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.18]);

  return (
    <div ref={sectionRef} className="relative h-[220vh] overflow-hidden">
      <div className="sticky top-0 h-screen overflow-hidden">
        <Image
          src={bgImageSrc}
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div
            style={{ width: mediaWidth, height: mediaHeight }}
            className="rounded-2xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.45)] border border-white/15"
          >
            {mediaType === 'video' ? (
              <video
                src={mediaSrc}
                poster={posterSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              <Image src={mediaSrc} alt={title || 'Media content'} width={1920} height={1080} className="h-full w-full object-cover" />
            )}
          </motion.div>

          <motion.div
            style={{ opacity: titleOpacity }}
            className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 ${
              textBlend ? 'mix-blend-difference' : 'mix-blend-normal'
            }`}
          >
            {date && <p className="text-primary-foreground/90 text-sm md:text-lg mb-4">{date}</p>}
            {title && <h2 className="text-3xl md:text-6xl font-heading text-white tracking-tight">{title}</h2>}
            {scrollToExpand && <p className="text-white/85 mt-5 text-xs md:text-base uppercase tracking-[0.25em]">{scrollToExpand}</p>}
          </motion.div>
        </div>
      </div>

      <motion.section
        style={{ opacity: contentOpacity }}
        className="relative z-20 -mt-[28vh] pb-24 px-4 md:px-10"
      >
        <div className="max-w-5xl mx-auto rounded-3xl bg-black/75 text-white border border-white/15 shadow-2xl p-8 md:p-12 backdrop-blur-md">
          {children}
        </div>
      </motion.section>
    </div>
  );
};

export default ScrollExpandMedia;
