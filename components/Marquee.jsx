'use client';
//File : components/Marquee.jsx
import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import { villas } from '@/data/villas';
import VillaLightbox from '@/components/VillaLightbox';

// Single filled star used for the rating row
function StarIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.87L12 17.55l-6.18 3.25L7 13.93l-5-4.87 6.91-1L12 1.8z" />
    </svg>
  );
}

// Villa card with its own image carousel
function VillaCard({ villa, index, onOpen }) {
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const total = villa.images.length;

  const goTo = (next, dir) => {
    setDirection(dir);
    setSlide((next + total) % total);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="villa-card bg-white rounded-[32px] border border-black/10 shadow-xl overflow-hidden flex flex-col"
    >
      {/* Image Carousel */}
      <div
        onClick={() => onOpen(villa, slide)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(villa, slide); }
        }}
        aria-label={`Open ${villa.name} photos and details`}
        className="villa-card__carousel relative w-full h-[300px] sm:h-[340px] lg:h-[380px] bg-neutral-200 overflow-hidden group cursor-zoom-in outline-none"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={slide}
            custom={direction}
            initial={{ opacity: 0, x: direction >= 0 ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction >= 0 ? -60 : 60 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={villa.images[slide]}
              alt={`${villa.name} — photo ${slide + 1} of ${total}`}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Previous Arrow */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); goTo(slide - 1, -1); }}
          aria-label={`Previous photo of ${villa.name}`}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md border border-black/10 text-black flex items-center justify-center shadow-md hover:bg-white hover:scale-110 transition-all"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
            <path d="M15 5L8 12l7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Next Arrow */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); goTo(slide + 1, 1); }}
          aria-label={`Next photo of ${villa.name}`}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md border border-black/10 text-black flex items-center justify-center shadow-md hover:bg-white hover:scale-110 transition-all"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
            <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* View All Photos Hint */}
        <span className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          view all {total} photos
        </span>

        {/* Bullet Points */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/35 backdrop-blur-md px-2.5 py-1.5 rounded-full">
          {villa.images.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={(e) => { e.stopPropagation(); goTo(dotIdx, dotIdx > slide ? 1 : -1); }}
              aria-label={`Go to photo ${dotIdx + 1} of ${villa.name}`}
              aria-current={dotIdx === slide}
              className={`rounded-full transition-all duration-300 ${
                dotIdx === slide ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/55 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card Content */}
      <div className="villa-card__body flex flex-col flex-1 p-6">
        <h3 className="text-2xl font-black tracking-tight capitalize font-epilogue text-black">
          <button
            type="button"
            onClick={() => onOpen(villa, slide)}
            className="text-left hover:text-brand-orange transition-colors"
          >
            {villa.name}
          </button>
        </h3>
        <p className="text-sm font-medium text-neutral-600 mt-0.5">{villa.location}</p>

        {/* 5 Star Rating */}
        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center gap-0.5 text-[#FF5C00]">
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <StarIcon
                key={starIdx}
                className={`w-4 h-4 ${starIdx < villa.rating ? 'opacity-100' : 'opacity-25'}`}
              />
            ))}
          </div>
          <span className="text-xs font-extrabold text-black">{villa.rating.toFixed(1)}</span>
          <span className="text-xs font-medium text-neutral-500">({villa.reviewCount} reviews)</span>
        </div>

        <p className="text-sm font-medium text-neutral-700 mt-3">{villa.summary}</p>

        <p className="text-lg font-black tracking-tight text-black mt-4">
          {villa.price}
          <span className="text-sm font-medium text-neutral-500"> / night</span>
        </p>

        {/* Booking Buttons */}
        <div className="grid grid-cols-2 gap-2 sm:gap-2.5 mt-5">
          <a
            href="#"
            className="h-11 px-3 rounded-xl bg-black text-white flex items-center justify-center text-center font-extrabold text-[13px] sm:text-sm leading-none tracking-tight hover:bg-neutral-800 transition-colors"
          >
            book now
          </a>
          <a
            href="#"
            className="h-11 px-3 rounded-xl bg-transparent text-black border-2 border-black flex items-center justify-center text-center font-extrabold text-[13px] sm:text-sm leading-none tracking-tight hover:bg-black hover:text-white transition-colors"
          >
            advance booking
          </a>
        </div>

        {/* Reviews Link */}
        <a
          href="#reviews"
          className="text-sm font-medium text-neutral-700 underline underline-offset-4 hover:text-black transition-colors mt-4 self-start"
        >
          read reviews
        </a>
      </div>
    </motion.article>
  );
}

export default function Marquee() {
  const containerRef = useRef(null);
  // Which villa the fullscreen viewer is showing, and from which photo
  const [openVilla, setOpenVilla] = useState(null);

  // Track scroll progress through the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Smooth physics spring for scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });

  // Map scroll progress to horizontal translation
  const xTransform = useTransform(smoothProgress, [0, 1], ["15%", "-45%"]);

  return (
    <section 
      ref={containerRef}
      data-bg-section="light" 
      data-theme-section="light" 
      className="horizontal-words bg-[#F4F0EA] text-black min-h-screen w-full flex flex-col justify-between items-center py-16 md:py-24 px-4 relative overflow-hidden font-sans border-b border-black/10 select-none"
    >

      {/* Title Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="services__row-title text-center max-w-3xl mb-12 md:mb-24"
      >
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-black font-epilogue">
          find your next{' '}
          <span className="relative inline-block">
            <em className="font-serif italic font-normal text-black">Villa:</em>
            <div className="services__line-svg absolute -bottom-3 left-0 w-full text-black pointer-events-none">
              <svg viewBox="0 0 178 12" fill="none" className="w-full h-full">
                <path d="M1 9.5C59.3 4.2 118.2 2.2 177 1.8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M34 11C72.1 8.8 110.4 7.8 148.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </span>
        </h2>
      </motion.div>

      {/* Villa Cards Grid */}
      <div className="villa-cards w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 z-20 mb-16 md:mb-24">
        {villas.map((villa, idx) => (
          <VillaCard
            key={villa.name}
            villa={villa}
            index={idx}
            onOpen={(clickedVilla, startIndex) => setOpenVilla({ villa: clickedVilla, startIndex })}
          />
        ))}
      </div>

      {/* Bottom Copy Text: Centered */}
      <div className="horizontal-words__bottom-text w-full max-w-2xl mx-auto text-center z-20 pb-4">
        <p className="horizontal-words__bottom-text-l text-base sm:text-xl md:text-2xl text-neutral-900 leading-relaxed font-medium">
          Over the past years our guests have left us <em className="italic font-serif font-normal">excellent</em> feedback, stay after stay. Clean homes, easy booking and hosts who actually answer &mdash;{' '}
          <a href="#reviews" className="underline underline-offset-4 font-bold hover:opacity-70 transition-opacity">
            see my reviews and feedbacks
          </a>
        </p>
      </div>

      {/* Fullscreen Villa Viewer */}
      <AnimatePresence>
        {openVilla && (
          <VillaLightbox
            villa={openVilla.villa}
            startIndex={openVilla.startIndex}
            onClose={() => setOpenVilla(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
}


