'use client';
//File : components/Reviews.jsx
//Guest reviews with pill based year filtering
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reviews, reviewYears } from '@/data/reviews';

// Single filled star used for the rating row
function StarIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.87L12 17.55l-6.18 3.25L7 13.93l-5-4.87 6.91-1L12 1.8z" />
    </svg>
  );
}

const filters = ['all', ...reviewYears];

export default function Reviews() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleReviews = activeFilter === 'all'
    ? reviews
    : reviews.filter((review) => review.year === activeFilter);

  const averageRating = (
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <section
      id="reviews"
      data-nav-theme="light"
      className="reviews bg-black text-white py-20 md:py-32 px-4 md:px-8 relative overflow-hidden font-sans scroll-mt-24"
    >
      <div className="container max-w-[1400px] mx-auto flex flex-col items-center">

        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="reviews__title text-center max-w-3xl mb-10 md:mb-14"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-epilogue">
            reviews from the past{' '}
            <span className="relative inline-block">
              <em className="font-serif italic font-normal text-white">4 years:</em>
              <div className="reviews__line-svg absolute -bottom-3 left-0 w-full text-white pointer-events-none">
                <svg viewBox="0 0 178 12" fill="none" className="w-full h-full">
                  <path d="M1 9.5C59.3 4.2 118.2 2.2 177 1.8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M34 11C72.1 8.8 110.4 7.8 148.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </span>
          </h2>

          {/* Average Rating Summary */}
          <div className="flex items-center justify-center gap-2.5 mt-10">
            <div className="flex items-center gap-0.5 text-[#FF5C00]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <StarIcon key={idx} className="w-5 h-5" />
              ))}
            </div>
            <span className="text-base font-extrabold text-white">{averageRating}</span>
            <span className="text-base font-medium text-white/60">
              from {reviews.length} guest reviews
            </span>
          </div>
        </motion.div>

        {/* Year Filter Pills */}
        <div className="reviews__filters flex flex-wrap items-center justify-center gap-2.5 mb-10 md:mb-14  bg-[#121212] rounded-full p-2 shadow-sm">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            const count = filter === 'all'
              ? reviews.length
              : reviews.filter((review) => review.year === filter).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`px-5 py-3 rounded-full text-sm font-extrabold tracking-tight transition-all duration-300 ${
                  isActive
                    ? 'bg-black text-white  shadow-md scale-105'
                    : 'bg-white/10 text-white  hover:bg-white/20'
                }`}
                data-custom-cursor="click"
              >
                {filter === 'all' ? 'all reviews' : filter}
                <span className={`ml-2 text-xs font-bold ${isActive ? 'text-white/45' : 'text-white/50'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Review Cards Grid */}
        <div className="reviews__grid w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {visibleReviews.map((review) => (
              <motion.article
                key={`${review.name}-${review.date}`}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="review-card bg-[#121212] rounded-[28px] border border-black/10 p-6 flex flex-col shadow-xl hover:shadow-xl transition-shadow"
              >
                {/* Top Row: Rating + Name on the left, Villa on the right */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col items-start gap-1.5">
                    <div className="flex items-center gap-0.5 text-[#f7f7f7]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <StarIcon
                          key={starIdx}
                          className={`w-4 h-4 ${starIdx < review.rating ? 'opacity-100' : 'opacity-25'}`}
                        />
                      ))}
                    </div>
                    <span className="text-base font-black tracking-tight text-white leading-none">
                      {review.name}
                    </span>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-black text-white text-[11px] font-white uppercase tracking-wider whitespace-nowrap shrink-0">
                    {review.villa}
                  </span>
                </div>

                {/* Feedback Text */}
                <p className="text-sm text-neutral-400 leading-relaxed font-medium mt-4">
                  &ldquo;{review.text}&rdquo;
                </p>

                <span className="text-xs font-bold text-neutral-500 mt-5">{review.date}</span>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {visibleReviews.length === 0 && (
          <p className="text-base font-medium text-white/60 py-12">
            No reviews from {activeFilter} yet.
          </p>
        )}

      </div>
    </section>
  );
}
