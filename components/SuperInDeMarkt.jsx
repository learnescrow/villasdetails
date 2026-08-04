'use client';
//File : components/SuperInDeMarkt.jsx
//Gallery section — every photo from every villa in one swipeable fanned deck
import { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { galleryImages, villas } from '@/data/villas';
import VillaLightbox from '@/components/VillaLightbox';

// How many cards stay visible on each side of the active one
const VISIBLE_SIDE = 3;
// Horizontal drag distance (px) that counts as a swipe
const SWIPE_THRESHOLD = 60;

export default function SuperInDeMarkt() {
  const [activeIndex, setActiveIndex] = useState(Math.floor(galleryImages.length / 2));
  const [dragX, setDragX] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dragStartX = useRef(null);
  const dragStartY = useRef(null);
  const isDragging = useRef(false);
  const deckRef = useRef(null);

  const total = galleryImages.length;
  const activeCard = galleryImages[activeIndex];

  const goTo = (next) => setActiveIndex(((next % total) + total) % total);

  // Touch / mouse drag to flick through the deck
  const onPointerDown = (e) => {
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    isDragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!isDragging.current || dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    const deltaY = e.clientY - dragStartY.current;
    // Let the page scroll if the gesture is mostly vertical
    if (Math.abs(deltaY) > Math.abs(deltaX) * 1.5) return;
    setDragX(deltaX);
  };

  const onPointerUp = () => {
    if (!isDragging.current) return;
    if (dragX <= -SWIPE_THRESHOLD) goTo(activeIndex + 1);
    else if (dragX >= SWIPE_THRESHOLD) goTo(activeIndex - 1);
    isDragging.current = false;
    dragStartX.current = null;
    dragStartY.current = null;
    setDragX(0);
  };

  // Arrow keys when the deck has focus
  useEffect(() => {
    const node = deckRef.current;
    if (!node) return;

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(activeIndex - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(activeIndex + 1); }
    };

    node.addEventListener('keydown', onKeyDown);
    return () => node.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  return (
    <section data-nav-theme="dark" className="flick bg-black text-white py-24 md:py-36 px-4 relative overflow-hidden flex flex-col items-center justify-center min-h-screen">
      <div className="container max-w-[1400px] mx-auto flex flex-col items-center relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mb-6 md:mb-10">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-epilogue">
            the{' '}
            <span className="relative inline-block">
              <em className="font-serif italic font-normal text-white">gallery:</em>
              <div className="absolute -bottom-3 left-0 w-full text-white pointer-events-none">
                <svg viewBox="0 0 178 12" fill="none" className="w-full h-full">
                  <path d="M1 9.5C59.3 4.2 118.2 2.2 177 1.8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M34 11C72.1 8.8 110.4 7.8 148.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </span>
          </h2>
          <p className="text-sm sm:text-base text-white/70 font-medium mt-8">
            every room, every view — swipe through all {total} photos of our villas.
          </p>
        </div>

        {/* Fanned Cards Stack Deck */}
        <div className="flick-group relative w-full flex items-center justify-center min-h-[420px] sm:min-h-[500px] md:min-h-[560px] my-4">

          {/* Left White Scribble SVG */}
          <div className="flick-group__blob-scribble-svg absolute left-2 sm:left-12 md:left-24 top-8 w-16 sm:w-24 md:w-32 h-auto text-white pointer-events-none z-0 opacity-90">
            <svg viewBox="0 0 80 109" fill="none" className="w-full h-full">
              <path d="M11.1056 107.429C11.1056 107.429 41.3921 75.9563 1.85536 45.3846C39.6893 67.1983 37.5729 21.5813 34.6647 13.925C40.0573 22.0799 70.3664 2.85966 78.508 1.48835" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>


          {/* Swipeable Fanned Stack Container */}
          <div
            ref={deckRef}
            tabIndex={0}
            role="group"
            aria-label="Villa photo gallery — swipe or use arrow keys"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            className="relative flex items-center justify-center z-10 scale-90 sm:scale-100 transition-transform touch-pan-y outline-none cursor-grab active:cursor-grabbing"
          >

            {galleryImages.map((card, idx) => {
              const offset = idx - activeIndex;
              const isCenter = idx === activeIndex;
              const isOffscreen = Math.abs(offset) > VISIBLE_SIDE;

              const rotateDeg = offset * 6.5;
              const translateX = offset * 55 + (isCenter ? dragX : dragX * 0.4);
              const translateY = Math.abs(offset) * 12;
              const zIndex = 30 - Math.abs(offset) * 5;

              return (
                <div
                  key={`${card.image}-${idx}`}
                  onClick={() => { if (Math.abs(dragX) < 5) goTo(idx); }}
                  className={`flick-card absolute ease-out cursor-pointer group select-none ${
                    isDragging.current ? 'transition-none' : 'transition-all duration-500'
                  } ${isOffscreen ? 'pointer-events-none' : ''}`}
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotateDeg}deg) ${isCenter ? 'scale(1.06)' : 'scale(0.92)'}`,
                    zIndex: zIndex,
                    opacity: isOffscreen ? 0 : Math.abs(offset) > 2 ? 0.4 : 1,
                  }}
                  data-custom-cursor="drag"
                >
                  <div className={`relative w-[180px] sm:w-[230px] md:w-[270px] aspect-[9/14] rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl transition-all ${
                    isCenter ? 'border-4 border-white shadow-[0_20px_50px_rgba(0,0,0,0.8)]' : 'border border-neutral-700 brightness-90 hover:brightness-100'
                  }`}>
                    <img
                      src={card.image}
                      alt={`${card.villa} — photo ${card.photoIndex} of ${card.photoCount}`}
                      draggable="false"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    />

                    {/* Top Right Photo Counter (Only on active card) */}
                    {isCenter && (
                      <div className="absolute top-4 right-4 bg-white/95 text-black px-2.5 py-1 rounded-full text-[11px] font-bold shadow-md flex items-center gap-1 z-20 pointer-events-none">
                        <span>✦</span> {card.photoIndex}/{card.photoCount}
                      </div>
                    )}

                    {/* Villa Name Badge at bottom edge of active card */}
                    {isCenter && (
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                        <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider ${card.theme} shadow-lg border border-black whitespace-nowrap`}>
                          {card.villa}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-8 md:left-16 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110"
            data-custom-cursor="click"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <path d="M15 5L8 12l7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next photo"
            className="absolute right-2 sm:right-8 md:right-16 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110"
            data-custom-cursor="click"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Bottom Title & View Villa Link */}
        <div className="flick-group__bottom text-center mt-12 md:mt-16 flex flex-col items-center">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-1 lowercase font-epilogue">
            {activeCard.villa}
          </h3>
          <p className="text-sm sm:text-base text-white/70 font-medium mb-4">{activeCard.location}</p>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="draw-btn relative inline-flex flex-col items-center text-white font-bold text-base md:text-lg tracking-wide group hover:text-brand-lime transition-colors"
            data-custom-cursor="click"
          >
            <span>View villa</span>
            <svg viewBox="0 0 169 10" fill="none" className="draw-btn__svg w-full mt-1 text-white group-hover:text-brand-lime transition-colors">
              <path d="M1 6.5661C56.3941 3.06082 112.187 1.20095 168 0.999878" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
              <path d="M32.1313 8.63371C68.2147 6.92799 104.462 6.13378 140.695 6.25107" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
            </svg>
          </button>

          {/* Progress Dots — one per photo */}
          <div className="hidden flex items-center justify-center flex-wrap gap-2 mt-8 max-w-md">
            {galleryImages.map((_, idx) => (
              <button
                key={`dot-${idx}`}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to photo ${idx + 1} of ${total}`}
                aria-current={idx === activeIndex}
                className={`rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/35 hover:bg-white/70'
                }`}
                data-custom-cursor="click"
              />
            ))}
          </div>
        </div>

      </div>

      {/* Fullscreen Villa Viewer */}
      <AnimatePresence>
        {lightboxOpen && (
          <VillaLightbox
            villa={villas[activeCard.villaIndex]}
            startIndex={activeCard.slide}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
