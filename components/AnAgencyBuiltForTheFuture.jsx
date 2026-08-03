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
  const card1Y = useTransform(scrollYProgress, [0.1, 0.6], [30, -15]);
  const card2Y = useTransform(scrollYProgress, [0.1, 0.6], [45, 15]);
  const card3Y = useTransform(scrollYProgress, [0.1, 0.6], [20, -20]);
  const card4Y = useTransform(scrollYProgress, [0.1, 0.6], [35, 10]);

  const pill1Y = useTransform(scrollYProgress, [0.1, 0.6], [20, -30]);
  const pill2Y = useTransform(scrollYProgress, [0.1, 0.6], [-15, 25]);
  const pill3Y = useTransform(scrollYProgress, [0.1, 0.6], [30, -15]);

  return (
    <section data-nav-theme="light" ref={containerRef} className="future bg-[#F2EFE9] text-black py-16 sm:py-24 md:py-36 px-4 md:px-8 relative overflow-hidden font-sans">
      <div className="container max-w-[1400px] mx-auto flex flex-col items-center">
        
        {/* Title Header matching uploaded screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="future__row-title text-center max-w-3xl mb-12 sm:mb-16 md:mb-20 relative"
        >
          <h2 className="text-3xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-black leading-[1.05] font-epilogue">
            an agency built<br />
            for the future.<br />
            <span className="font-serif italic font-normal text-black text-3xl sm:text-6xl md:text-7xl">from </span>
            <span className="font-sans italic font-normal text-3xl sm:text-6xl md:text-7xl relative inline-flex items-center gap-2">
              <span>TV to TikTok.</span>
              
              {/* Green Hands-Love Sticker Badge SVG next to TikTok. */}
              <div className="future__love-sticker inline-block w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 transform rotate-6 animate-float-slow">
                <svg viewBox="0 0 156 111" fill="none" className="w-full h-full text-[#2D7864]">
                  <path d="M139.632 56.6229C138.945 54.9549 138.479 53.1776 137.734 51.5301C137.232 50.6698 136.372 50.0011 136.091 49.0027C134.374 44.2925 130.6 40.7647 127.769 36.7374C126.759 35.3821 125.792 33.9922 124.737 32.6717C124.261 32.0822 123.598 31.6652 123.191 31.0409C122.663 30.2002 122.046 29.3936 121.272 28.7685C119.893 27.6866 118.371 26.8104 116.858 25.904C115.735 25.2789 114.537 24.7895 113.212 24.6389C112.776 24.5857 112.364 24.4682 111.997 24.2256C110.776 23.4071 109.548 22.5184 108.324 21.7003C108.04 21.5243 107.734 21.4028 107.415 21.3055C106.393 21.0318 105.485 20.5208 104.651 19.8809C103.925 19.3044 103.002 19.1211 102.167 18.7489C99.4802 17.6948 96.7903 16.4669 93.9024 16.1997C92.1318 16.0455 90.4094 16.7105 88.8861 17.5689C87.755 18.2442 86.6873 19.0113 86.4027 20.2475C86.3512 20.4476 86.3006 20.654 86.2119 20.8396C86.1086 21.0626 85.9524 21.2505 85.8016 21.3653" fill="currentColor"/>
                </svg>
              </div>
            </span>
          </h2>

          {/* Title Underline SVG matching screenshot */}
          <div className="future__title-line w-full max-w-sm sm:max-w-md mx-auto mt-2 text-black">
            <svg viewBox="0 0 634 28" fill="none" className="w-full h-auto">
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                d="M2 26C41.0237 23.1556 79.9927 19.9419 118.634 15.5521C169.106 9.98633 227.314 2.42393 275.206 2C280.46 2.57436 264.768 4.99488 262.462 5.55556C257.837 6.43078 252.529 7.47009 247.317 8.59146C239.594 10.3556 212.496 15.8393 226.932 19.8051C239.594 22.6359 263.663 21.9521 280.978 21.3504C314.817 19.9829 349.311 16.7419 383.204 14.7863C465.931 9.5077 549.191 10.547 632 14.1436"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </motion.div>

        {/* Center Cards Showcase Composition - Scaled & Overlapping Responsive Layout for Mobile */}
        <div className="future__row-cards relative w-full flex items-center justify-center py-8 sm:py-12 my-2 sm:my-6 min-h-[300px] sm:min-h-[380px] md:min-h-[460px]">
          
          {/* Blue Flower Blob SVG background */}
          <div className="future__bg-shape absolute left-0 sm:left-6 md:left-12 top-1/2 -translate-y-1/2 w-[180px] sm:w-[320px] md:w-[480px] h-auto pointer-events-none -z-0">
            <svg viewBox="0 0 527 526" fill="none" className="w-full h-full text-[#82A0FF]">
              <motion.path
                d="M526.774 229.982V230.166C525.509 236.241 524.719 242.552 521.399 248.101C517.447 254.229 512.335 259.251 507.197 264.353C500.847 270.533 493.127 274.951 485.644 279.475C481.006 281.894 476.053 283.787 471.389 286.233C459.269 292.729 445.963 296.069 433.21 300.829C427.756 303.169 421.748 303.511 416.189 305.536C409.022 307.85 401.512 308.955 394.108 310.348C388.786 311.348 383.569 312.663 378.2 312.5"
                fill="#82A0FF"
                opacity="0.85"
                style={{ pathLength: svgPathLength }}
              />
            </svg>
          </div>

          {/* Overlapping Cards Row matching uploaded mobile screenshot */}
          <div className="flex items-center justify-center relative z-10 scale-95 sm:scale-100 transition-transform">
            
            {/* Card 1 */}
            <motion.div
              style={{ y: card1Y }}
              className="future__cards-item relative z-10 -rotate-[7.5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[105px] sm:w-[180px] md:w-[220px] aspect-[4/5] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-xl bg-neutral-200 border border-neutral-300">
                <img
                  src="/images/686b8e614494dac669a4099c_c310914b5a1a573b4c7499e9531f8d52_DE.avif"
                  alt="Douwe Egberts"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Flying Tag 1 */}
              <motion.div style={{ y: pill1Y }} className="future__flying-tag absolute top-4 sm:top-6 -right-8 sm:-right-16 z-30 pointer-events-none">
                <div className="flying-tag__wrap bg-[#FFE1F0] text-black text-[8px] sm:text-xs font-bold px-2 py-0.5 sm:px-4 sm:py-1.5 rounded-full border border-black shadow-md whitespace-nowrap">
                  girls just wanna have fun!
                </div>
              </motion.div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              style={{ y: card2Y }}
              className="future__cards-item is--2 relative z-20 -ml-6 sm:-ml-12 rotate-[3.5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[105px] sm:w-[180px] md:w-[220px] aspect-[4/5] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-xl bg-neutral-200 border border-neutral-300">
                <img
                  src="/images/686b8e607142a7a25157d9dd_1875b9852ca289170917f9060c95b6a4_BolpuntJapie.avif"
                  alt="Bol.com Japie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Flying Tag 2 */}
              <motion.div style={{ y: pill2Y }} className="future__flying-tag is--2 absolute bottom-4 sm:bottom-6 right-1 sm:right-4 z-30 pointer-events-none">
                <div className="flying-tag__wrap bg-[#FF5C00] text-white text-[8px] sm:text-xs font-bold px-2 py-0.5 sm:px-4 sm:py-1.5 rounded-full border border-black shadow-md whitespace-nowrap">
                  mainstream is not a dirty word
                </div>
              </motion.div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              style={{ y: card3Y }}
              className="future__cards-item is--3 relative z-30 -ml-6 sm:-ml-10 -rotate-[5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[105px] sm:w-[180px] md:w-[220px] aspect-[4/5] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-xl bg-neutral-200 border border-neutral-300">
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
              className="future__cards-item is--4 relative z-40 -ml-6 sm:-ml-10 rotate-[3.5deg] flex-shrink-0 group hover:rotate-0 transition-transform duration-500"
              data-custom-cursor="click"
            >
              <div className="future-image w-[105px] sm:w-[180px] md:w-[220px] aspect-[4/5] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-xl bg-neutral-200 border border-neutral-300">
                <img
                  src="/images/686b8e607d351d1335f06e04_f1aafb2150d81c3990c906d901d2e7e4_Esprix.avif"
                  alt="Esprix Award"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Flying Tag 3 */}
              <motion.div style={{ y: pill3Y }} className="future__flying-tag is--3 absolute top-4 sm:top-6 -right-6 sm:-right-12 z-50 pointer-events-none">
                <div className="flying-tag__wrap bg-[#E6FAB9] text-black text-[8px] sm:text-xs font-bold px-2 py-0.5 sm:px-4 sm:py-1.5 rounded-full border border-black shadow-md whitespace-nowrap">
                  arrogance = old fashioned
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>

        {/* Bottom Copy Text matching uploaded mobile screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="future__row-text text-center max-w-lg mx-auto mt-8 sm:mt-12 md:mt-16 px-2"
        >
          <p className="future__text-p text-sm sm:text-base md:text-lg text-neutral-900 font-medium leading-[1.5]">
            To reach the new generation you need to know where they are. We are a true 360° agency, working the whole spectrum from TikTok content to TVC and from influencer collabs to out of home spectaculars.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
