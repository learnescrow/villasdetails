'use client';
//File : components/VillaLightbox.jsx
//Fullscreen villa viewer — details panel, large photo, arrows and thumbnail strip
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VillaLightbox({ villa, startIndex = 0, onClose }) {
  const [slide, setSlide] = useState(startIndex);

  const total = villa?.images?.length ?? 0;

  const goTo = useCallback(
    (next) => setSlide(((next % total) + total) % total),
    [total]
  );

  // Reset to the photo the user opened from
  useEffect(() => setSlide(startIndex), [startIndex, villa]);

  // Escape to close, arrows to navigate, and lock the page behind the modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goTo(slide - 1);
      if (e.key === 'ArrowRight') goTo(slide + 1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [slide, goTo, onClose]);

  if (!villa) return null;

  const details = [
    { label: 'Price', value: `${villa.price} / night` },
    { label: 'Bedrooms', value: villa.bedrooms },
    { label: 'Parking', value: villa.parking },
    { label: 'Pool?', value: villa.pool },
    { label: 'Amenities', value: villa.amenities },
    { label: 'Contact', value: villa.contact }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${villa.name} photos and details`}
      className="villa-lightbox fixed inset-0 z-[200] bg-[#0B0B0B] text-white overflow-y-auto"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="fixed top-4 right-4 md:top-6 md:right-8 z-30 w-11 h-11 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        data-custom-cursor="click"
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="min-h-full w-full max-w-[1600px] mx-auto px-4 md:px-8 py-16 md:py-12 flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10"
      >

        {/* Details Panel */}
        <aside className="villa-lightbox__details w-full lg:w-[300px] xl:w-[340px] lg:shrink-0 order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-serif italic font-normal capitalize mb-1">
            {villa.name}
          </h2>
          <p className="text-sm text-white/50 font-medium mb-8">{villa.location}</p>

          <dl className="flex flex-col">
            {details.map((row) => (
              <div key={row.label} className="border-t border-white/15 py-5">
                <dt className="text-2xl md:text-[1.75rem] font-serif italic font-normal text-white/90 leading-none">
                  {row.label}
                </dt>
                <dd className="text-sm font-bold text-white/70 mt-3 leading-relaxed">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={villa.link || '#'}
            className="inline-flex items-center justify-center mt-8 px-10 h-14 rounded-full border border-white/30 bg-white/5 text-white text-lg font-serif italic hover:bg-white hover:text-black transition-colors"
            data-custom-cursor="click"
          >
            Book Now!
          </a>
        </aside>

        {/* Photo Viewer */}
        <div className="villa-lightbox__viewer flex-1 order-1 lg:order-2 flex flex-col items-center min-w-0">
          <div className="relative w-full flex items-center justify-center">

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={() => goTo(slide - 1)}
              aria-label="Previous photo"
              className="absolute left-0 md:-left-4 z-20 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              data-custom-cursor="click"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                <path d="M15 4L7 12l8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Active Photo */}
            <div className="w-full aspect-[4/3] md:aspect-[16/10] bg-black/40 rounded-lg overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide}
                  src={villa.images[slide]}
                  alt={`${villa.name} — photo ${slide + 1} of ${total}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  draggable="false"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={() => goTo(slide + 1)}
              aria-label="Next photo"
              className="absolute right-0 md:-right-4 z-20 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              data-custom-cursor="click"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                <path d="M9 4l8 8-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="villa-lightbox__thumbs w-full flex items-center justify-start md:justify-center gap-2.5 mt-5 overflow-x-auto pb-2">
            {villa.images.map((image, idx) => (
              <button
                key={image + idx}
                type="button"
                onClick={() => setSlide(idx)}
                aria-label={`Show photo ${idx + 1}`}
                aria-current={idx === slide}
                className={`relative shrink-0 w-[92px] h-[62px] rounded-md overflow-hidden transition-all duration-300 ${
                  idx === slide
                    ? 'ring-2 ring-white opacity-100'
                    : 'opacity-50 hover:opacity-90'
                }`}
                data-custom-cursor="click"
              >
                <img
                  src={image}
                  alt=""
                  draggable="false"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <p className="text-xs font-bold text-white/40 mt-3">
            {slide + 1} / {total}
          </p>
        </div>

      </div>
    </motion.div>
  );
}
