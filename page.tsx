'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { ArrowRight, Hammer, PencilRuler, ShieldCheck, Star, Images } from 'lucide-react';
import { CanvasSequence } from '@/components/ui/canvas-sequence';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import { Gallery4 } from '@/components/ui/gallery4';
import ProductHorizon from '@/components/ui/product-horizon';
import { ZoomParallax } from '@/components/ui/zoom-parallax';
import { ClientLogoSlider } from '@/components/ui/client-logo-slider';
import StackedPanelsCursorIntereactiveComponent from '@/components/ui/stacked-panels-cursor-intereactive-component';

const GOOGLE_REVIEW_URL =
  'https://www.google.com/search?q=rasiky#lrd=0x1dcc5dd343f631d7:0xbbacc5fce2a802df,1';

const PARALLAX_IMAGES = [
  { src: '/gallery/pexels-bozanguzel-12651509.jpg', alt: 'Custom kitchen joinery' },
  { src: '/gallery/pexels-curtis-adams-1694007-10827396.jpg', alt: 'Modern kitchen cabinets' },
  { src: '/gallery/pexels-dauphotographer-30907888.jpg', alt: 'Built-in wardrobe detail' },
  { src: '/gallery/pexels-ono-kosuki-5974392.jpg', alt: 'Joinery workshop precision' },
  { src: '/gallery/pexels-ron-lach-8817849.jpg', alt: 'Interior cabinetry installation' },
  { src: '/gallery/pexels-fotografiagmazg-10439748.jpg', alt: 'Kitchen island craftsmanship' },
  { src: '/gallery/pexels-thoinamcao-15124970.jpg', alt: 'Project detail finish' },
];

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(168,181,162,0.2),transparent_36%),radial-gradient(circle_at_80%_50%,rgba(232,227,217,0.45),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.55)_0%,rgba(245,245,242,0.85)_45%,rgba(236,231,223,0.95)_100%)]" />

      <section className="relative z-[1]">
        <CanvasSequence />
      </section>

      <ClientLogoSlider />

      <section className="py-24 md:py-32 border-b border-border/10 relative">
        <div className="absolute -top-24 right-10 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-14 items-center relative">
          <div>
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary mb-6 block">
              Joinery and Installation
            </span>
            <h2 className="text-4xl md:text-6xl font-heading tracking-tight leading-[0.92] mb-8">
              Designed around your space. Built for everyday use.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Rasiky combines bespoke kitchens and cabinetry with a practical online tools store. You can plan,
              build, and purchase in one place.
            </p>

            <div className="space-y-5">
              <Feature
                icon={<PencilRuler className="h-5 w-5" />}
                title="Custom Kitchen Design"
                description="Layout planning and finish selection tailored to your room dimensions."
              />
              <Feature
                icon={<Hammer className="h-5 w-5" />}
                title="Bespoke Cabinet Construction"
                description="Precision joinery, reliable hardware, and installation-ready detailing."
              />
              <Feature
                icon={<ShieldCheck className="h-5 w-5" />}
                title="Professional Product Line"
                description="RapidFoam, RapidBit, and RapidScrew products stocked for contractors and homeowners."
              />
            </div>
          </div>

          <div className="h-[520px] md:h-[620px] rounded-3xl border border-border/10 bg-foreground/[0.04] overflow-hidden">
            <StackedPanelsCursorIntereactiveComponent />
          </div>
        </div>
      </section>

      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/gallery/pexels-ono-kosuki-5974409.jpg"
        bgImageSrc="/gallery/pexels-curtis-adams-1694007-36777502.jpg"
        title="From concept to installation"
        date="Bespoke Kitchens and Cupboards"
        scrollToExpand="Scroll to reveal more"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-5xl font-heading mb-6 text-white">From concept to installation</h3>
          <p className="text-white/90 text-lg leading-relaxed mb-8">
            We handle design guidance, joinery manufacturing, and final installation. Then we support your
            maintenance and next build phase through our e-commerce catalog.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              View Portfolio <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/50 bg-black/25 text-white font-semibold hover:bg-white/15 transition-colors"
            >
              Shop Products
            </Link>
          </div>
        </div>
      </ScrollExpandMedia>

      <section className="bg-secondary/10 border-y border-border/10">
        <Gallery4 />
      </section>

      <section className="pt-10 pb-24 relative">
        <div className="container mx-auto px-6 max-w-7xl mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h3 className="text-3xl md:text-5xl font-heading tracking-tight">Past Work In Motion</h3>
            <p className="text-muted-foreground mt-3 max-w-2xl">
              Explore details from completed kitchens and cabinetry projects through an interactive scroll experience.
            </p>
          </div>
          <Link href="/library" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline underline-offset-4">
            Open full photo library <Images className="h-4 w-4" />
          </Link>
        </div>
        <ZoomParallax images={PARALLAX_IMAGES} />
      </section>

      <ProductHorizon />

      <section className="py-24 md:py-32 border-t border-border/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary mb-4 block">
                Testimonials
              </span>
              <h3 className="text-4xl md:text-5xl font-heading tracking-tight">Built on reviews and repeat clients</h3>
            </div>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary transition-colors"
            >
              Read Google Reviews <Star className="h-4 w-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <ReviewCard
              quote="Rasiky completely transformed our kitchen and built exactly what we envisioned."
              author="Lebo M."
              role="Homeowner, Sandton"
              image="/gallery/pexels-artbovich-6207944.jpg"
            />
            <ReviewCard
              quote="Clean installation, high-end finish quality, and strong communication from first visit to handover."
              author="Nadine R."
              role="Interior Designer, Cape Town"
              image="/gallery/pexels-dauphotographer-30907888.jpg"
            />
          </div>

          <div className="mt-10">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline underline-offset-4"
            >
              Open full testimonial page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-border/10 bg-white/75 p-5 shadow-sm">
      <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary grid place-items-center shrink-0">{icon}</div>
      <div>
        <h4 className="font-semibold text-lg">{title}</h4>
        <p className="text-muted-foreground text-sm mt-1">{description}</p>
      </div>
    </div>
  );
}

function ReviewCard({
  quote,
  author,
  role,
  image,
}: {
  quote: string;
  author: string;
  role: string;
  image: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-border/10 bg-white overflow-hidden shadow-sm"
    >
      <img src={image} alt={author} className="h-52 w-full object-cover" />
      <div className="p-7">
        <p className="text-lg leading-relaxed">"{quote}"</p>
        <p className="mt-5 font-semibold">{author}</p>
        <p className="text-muted-foreground text-sm">{role}</p>
      </div>
    </motion.article>
  );
}
