'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface Gallery4Props {
  title?: string;
  description?: string;
  items?: Gallery4Item[];
}

const defaultItems: Gallery4Item[] = [
  {
    id: 'kitchen-minimal',
    title: 'Minimal Kitchen Fitout',
    description:
      'Handleless cabinetry, hidden lighting, and a clean architectural island finished to installation-grade tolerance.',
    href: '/portfolio',
    image:
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1500&q=80',
  },
  {
    id: 'wardrobe-luxury',
    title: 'Luxury Wardrobe Wall',
    description:
      'Custom interior organization with premium hinges and soft-close systems for daily high-use reliability.',
    href: '/portfolio',
    image:
      'https://images.unsplash.com/photo-1616593969747-4797dc75033e?auto=format&fit=crop&w=1500&q=80',
  },
  {
    id: 'home-office',
    title: 'Built-in Office Joinery',
    description:
      'Bespoke shelving and integrated workspace storage designed for practical productivity and elegant lines.',
    href: '/portfolio',
    image:
      'https://images.unsplash.com/photo-1486946255434-2466348c2166?auto=format&fit=crop&w=1500&q=80',
  },
  {
    id: 'bath-vanity',
    title: 'Floating Vanity System',
    description:
      'Moisture-resistant cabinet construction with precision edge detailing for contemporary bathroom spaces.',
    href: '/portfolio',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1500&q=80',
  },
  {
    id: 'retail-fitout',
    title: 'Retail Display Joinery',
    description:
      'Commercial fitout pieces built for high traffic, clean presentation, and repeatable installation quality.',
    href: '/portfolio',
    image:
      'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1500&q=80',
  },
];

export function Gallery4({
  title = 'Rasiky Project Portfolio',
  description =
    'Browse selected kitchen and cabinetry installations that blend practical engineering with refined finishes.',
  items = defaultItems,
}: Gallery4Props) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) return;

    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };

    updateSelection();
    carouselApi.on('select', updateSelection);

    return () => {
      carouselApi.off('select', updateSelection);
    };
  }, [carouselApi]);

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mb-8 flex items-end justify-between md:mb-14 lg:mb-16 gap-8">
          <div className="flex flex-col gap-4 max-w-2xl">
            <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">{title}</h2>
            <p className="text-muted-foreground text-sm md:text-base">{description}</p>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => carouselApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => carouselApi?.scrollNext()}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            align: 'start',
            breakpoints: {
              '(max-width: 768px)': { dragFree: true },
            },
          }}
        >
          <CarouselContent className="ml-0 2xl:ml-[max(8rem,calc(50vw-700px))] 2xl:mr-[max(0rem,calc(50vw-700px))]">
            {items.map((item) => (
              <CarouselItem key={item.id} className="max-w-[320px] pl-[20px] lg:max-w-[400px]">
                <a href={item.href} className="group rounded-xl relative block h-full">
                  <div className="relative h-full min-h-[30rem] w-full overflow-hidden rounded-xl md:aspect-[5/4] lg:aspect-[4/5]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent mix-blend-multiply" />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 text-white md:p-8">
                      <div className="mb-2 pt-4 text-2xl font-semibold">{item.title}</div>
                      <div className="mb-8 line-clamp-3 text-sm text-gray-200 font-light">{item.description}</div>
                      <div className="flex items-center text-sm font-medium tracking-wide">
                        View Project
                        <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-8 flex justify-center gap-2">
          {items.map((_, index) => (
            <button
              key={index}
              className={`h-2 w-2 rounded-full transition-colors ${
                currentSlide === index ? 'bg-primary' : 'bg-primary/20'
              }`}
              onClick={() => carouselApi?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
