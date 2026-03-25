'use client';

import { Carousel } from 'embla-carousel-react';
import { useEffect, useRef } from 'react';
import { BookCard } from './BookCard';
import { ComicCard } from './ComicCard';

interface TrendingCarouselProps {
  items: Array<any>;
}

export const TrendingCarousel = ({ items }: TrendingCarouselProps) => {
  const [carouselRef, setCarouselRef] = useRef<HTMLDivElement>(null);
  const [emblaRef, setEmblaRef] = useRef<any>(null);

  useEffect(() => {
    if (carouselRef.current && !emblaRef.current) {
      const embla = new Carousel(carouselRef.current, {
        loop: true,
        align: 'start',
        draggable: true,
        dragFree: true,
        speed: 300,
      });
      setEmblaRef(embla);
    }
    return () => {
      if (emblaRef.current) {
        emblaRef.current.destroy();
        setEmblaRef(undefined);
      }
    };
  }, []);

  // Separate books and comics for display
  const books = items.filter((item: any) => item.type === 'book').slice(0, 5);
  const comics = items.filter((item: any) => item.type === 'comic').slice(0, 5);

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Trending Now</h2>
      <div className="relative">
        <div
          ref={setCarouselRef}
          className="embla overflow-hidden"
        >
          <div className="embla__container">
            <div className="embla__slides">
              {/* Books */}
              {books.map((book: any) => (
                <div key={book.id} className="embla__slide">
                  <BookCard book={book} />
                </div>
              ))}
              {/* Comics */}
              {comics.map((comic: any) => (
                <div key={comic.id} className="embla__slide">
                  <ComicCard comic={comic} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          className="embla__button embla__button--left"
          aria-label="Previous"
          onClick={() => emblaRef.current?.scrollPrev()}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          className="embla__button embla__button--right"
          aria-label="Next"
          onClick={() => emblaRef.current?.scrollNext()}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};