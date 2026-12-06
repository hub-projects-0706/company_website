import { useCallback, useEffect, useRef, useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonialsData } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionRef, isVisible] = useScrollReveal();
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const total = testimonialsData.length;

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const handleTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) next();
    if (diff < -45) prev();
  };

  // Show active + next card on desktop for a balanced 2-card editorial view
  const visibleCards = [
    testimonialsData[activeIndex],
    testimonialsData[(activeIndex + 1) % total],
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <SectionHeader
          eyebrow="Client Testimonials"
          title="Feedback from Partner Organizations"
          subtitle="Sample client perspective cards demonstrating how verified partner endorsements appear across desktop and mobile devices."
        />

        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {visibleCards.map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className={`flex flex-col justify-between p-7 sm:p-9 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-sm transition-all duration-300 ${
                  idx === 1 ? 'hidden lg:flex' : 'flex'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                      <Quote className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1 text-amber-500" aria-label="Sample 5 out of 5 rating">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {item.author}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500">
                      {item.designation}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700">
                    {item.project}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Carousel Navigation Controls */}
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {testimonialsData.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`View testimonial ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-blue-600'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="p-2.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="p-2.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
