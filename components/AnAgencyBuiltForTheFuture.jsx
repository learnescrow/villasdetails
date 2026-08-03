'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AnAgencyBuiltForTheFuture() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Scroll Parallax Transforms
  const svgPathLength = useTransform(scrollYProgress, [0.1, 0.45], [0, 1]);
  const card1Y = useTransform(scrollYProgress, [0.1, 0.6], [40, -20]);
  const card2Y = useTransform(scrollYProgress, [0.1, 0.6], [60, 20]);
  const card3Y = useTransform(scrollYProgress, [0.1, 0.6], [30, -30]);
  const card4Y = useTransform(scrollYProgress, [0.1, 0.6], [50, 10]);

  const pill1Y = useTransform(scrollYProgress, [0.1, 0.6], [30, -45]);
  const pill2Y = useTransform(scrollYProgress, [0.1, 0.6], [-20, 35]);
  const pill3Y = useTransform(scrollYProgress, [0.1, 0.6], [40, -25]);

  return (
    <section data-nav-theme="light"  ref={containerRef} className="future bg-[#F2EFE9] text-black py-24 md:py-36 px-4 md:px-8 relative overflow-hidden font-sans">
      <div className="container max-w-[1400px] mx-auto flex flex-col items-center">
        
        {/* Title Header with Staggered Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="future__row-title text-center max-w-3xl mb-16 md:mb-20"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-black leading-[1.02] font-epilogue">
            an agency built<br />
            for the future.<br />
            <span className="font-serif italic font-normal text-black text-4xl sm:text-6xl md:text-7xl">from </span>
            <span className="font-sans italic font-normal text-4xl sm:text-6xl md:text-7xl">TV to TikTok.</span>
          </h2>
        </motion.div>

        {/* Center Cards Showcase Composition */}
        <div className="future__row-cards relative w-full flex items-center justify-center py-12 my-6 min-h-[380px] md:min-h-[460px]">
          
          {/* Blue Flower Blob SVG background with Scroll-driven Draw Animation */}
          <div className="future__bg-shape absolute left-2 md:left-12 top-1/2 -translate-y-1/2 w-[240px] sm:w-[360px] md:w-[480px] h-auto pointer-events-none -z-0">
            <svg viewBox="0 0 527 526" fill="none" className="w-full h-full text-brand-blue">
              <motion.path
                d="M526.774 229.982V230.166C525.509 236.241 524.719 242.552 521.399 248.101C517.447 254.229 512.335 259.251 507.197 264.353C500.847 270.533 493.127 274.951 485.644 279.475C481.006 281.894 476.053 283.787 471.389 286.233C459.269 292.729 445.963 296.069 433.21 300.829C427.756 303.169 421.748 303.511 416.189 305.536C409.022 307.85 401.512 308.955 394.108 310.348C388.786 311.348 383.569 312.663 378.2 312.5"
                fill="#82A0FF"
                opacity="0.85"
                style={{ pathLength: svgPathLength }}
              />
            </svg>
          </div>

          {/* Overlapping Cards Row with Scroll Parallax */}
          <div className="flex items-center justify-center relative z-10 scale-90 sm:scale-100 transition-transform">
            
            {/* Card 1 */}
            <motion.div
              style={{ y: card1Y }}
              className="future__cards-item relative z-10 -rotate-[7.5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[140px] sm:w-[190px] md:w-[220px] aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-neutral-200 border border-neutral-300">
                <img
                  src="/images/686b8e614494dac669a4099c_c310914b5a1a573b4c7499e9531f8d52_DE.avif"
                  alt="Douwe Egberts"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Flying Tag 1 - girls just wanna have fun! */}
              <motion.div style={{ y: pill1Y }} className="future__flying-tag absolute top-6 -right-12 sm:-right-16 z-30 pointer-events-none">
                <div className="flying-tag__wrap bg-[#FFE1F0] text-black text-[10px] sm:text-xs font-bold px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-black shadow-md whitespace-nowrap">
                  girls just wanna have fun!
                </div>
              </motion.div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              style={{ y: card2Y }}
              className="future__cards-item is--2 relative z-20 -ml-10 sm:-ml-14 rotate-[3.5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[140px] sm:w-[190px] md:w-[220px] aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-neutral-200 border border-neutral-300">
                <img
                  src="/images/686b8e607142a7a25157d9dd_1875b9852ca289170917f9060c95b6a4_BolpuntJapie.avif"
                  alt="Bol.com Japie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Flying Tag 2 - mainstream is not a dirty word */}
              <motion.div style={{ y: pill2Y }} className="future__flying-tag is--2 absolute bottom-6 right-2 sm:right-4 z-30 pointer-events-none">
                <div className="flying-tag__wrap bg-[#FF5C00] text-white text-[10px] sm:text-xs font-bold px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-black shadow-md whitespace-nowrap">
                  mainstream is not a dirty word
                </div>
              </motion.div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              style={{ y: card3Y }}
              className="future__cards-item is--3 relative z-30 -ml-8 sm:-ml-12 -rotate-[5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[140px] sm:w-[190px] md:w-[220px] aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-neutral-200 border border-neutral-300">
                <img
                  src="/images/686b8e60ba19eb1109d3daa5_b1280272f47b3cd3ea25b91391935efa_RonaldoMassage.avif"
                  alt="Ronaldo Massage"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              style={{ y: card4Y }}
              className="future__cards-item is--4 relative z-40 -ml-8 sm:-ml-12 rotate-[3.5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[140px] sm:w-[190px] md:w-[220px] aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-neutral-200 border border-neutral-300">
                <img
                  src="/images/686b8e607d351d1335f06e04_f1aafb2150d81c3990c906d901d2e7e4_Esprix.avif"
                  alt="Esprix Award"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Flying Tag 3 - arrogance = old fashioned */}
              <motion.div style={{ y: pill3Y }} className="future__flying-tag is--3 absolute top-6 -right-8 sm:-right-12 z-50 pointer-events-none">
                <div className="flying-tag__wrap bg-[#E6FAB9] text-black text-[10px] sm:text-xs font-bold px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-black shadow-md whitespace-nowrap">
                  arrogance = old fashioned
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>

        {/* Bottom Copy Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="future__row-text text-center max-w-md mx-auto mt-12 md:mt-16"
        >
          <p className="future__text-p text-sm sm:text-base text-neutral-800 font-medium leading-[1.4]">
            To reach the new generation you need to know where they are. We are a true 360° agency, working the whole spectrum from TikTok content to TVC and from influencer collabs to out of home spectaculars.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
