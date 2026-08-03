'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Marquee() {
  const containerRef = useRef(null);

  // Track scroll progress through the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Smooth physics spring for scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001
  });

  // Map scroll progress to horizontal translation (scroll right to left)
  const xTransform = useTransform(smoothProgress, [0, 1], ["10%", "-40%"]);

  return (
    <section data-nav-theme="light" 
      ref={containerRef}
      data-bg-section="light"
      data-theme-section="light"
      className="horizontal-words bg-[#F2EFE9] text-black py-20 md:py-36 px-4 md:px-8 relative overflow-hidden font-sans border-b border-black/10"
    >
      <div className="horizontal-words__content max-w-[1400px] mx-auto relative">
        
        {/* Floating Sticker 1 - Green Digital Watch SVG */}
        <div className="horizontal-words__sticker-watch absolute -top-12 left-4 md:left-12 w-20 h-24 md:w-32 md:h-40 z-20 hover:scale-110 transition-transform cursor-pointer animate-float-slow" data-custom-cursor="click">
          <svg viewBox="0 0 104 134" fill="none" className="w-full h-full">
            <path d="M102.369 108.557C98.1432 118.675 89.4469 121.518 79.9347 124.888C76.1885 126.151 72.4937 127.755 68.6287 128.523C65.5437 129.038 62.2688 128.781 59.1561 129.418C55.8217 130.012 52.7051 131.395 49.3985 132.088C44.2028 133.299 38.3854 133.485 33.075 132.369C20.5215 129.383 9.82922 119.744 4.43557 108.184C1.15662 101.052 0.115111 91.8055 1.24374 84.0279C1.84963 80.0559 3.31487 76.2661 4.58209 72.504C6.26513 67.4668 7.52444 62.1009 7.52048 56.7745C7.5086 52.9451 6.37602 49.3691 5.35431 45.5714C4.51873 42.5023 3.77028 39.4056 3.10498 36.3008C2.20604 32.214 1.64767 27.9649 2.76837 23.8701C4.34053 17.5934 9.59953 12.0532 16.205 11.3641C20.1453 10.8929 24.0697 12.3423 27.808 13.7402C30.4494 14.6431 33.2413 16.342 35.6411 17.3716C38.4488 18.5676 40.5199 17.328 41.8268 14.5401C43.1534 11.9304 43.9771 8.97225 45.7987 6.61995C49.8103 0.980782 57.9641 -1.39923 64.13 1.95497C67.0605 3.4598 69.4009 6.00615 72.1017 7.81591C74.2045 9.29302 76.4974 10.4969 78.4734 12.1443C84.271 16.7974 85.269 23.9454 82.5444 30.7884C80.996 35.3504 74.8579 42.1539 79.9981 46.011C80.7267 46.5733 81.59 47.0485 82.4058 47.5198C85.5264 49.2306 88.6311 51.967 90.4725 55.2182C92.3971 58.5724 92.9991 62.1761 94.8207 65.463C95.8107 67.4034 97.074 69.2567 97.8621 71.3081C99.1491 75.082 99.4659 79.1134 100.757 82.8992C102.008 86.5267 102.305 90.364 102.864 94.134C103.727 99.0762 104.559 103.563 102.396 108.481L102.361 108.565L102.369 108.557Z" fill="#E6FAB9"/>
            <circle cx="52" cy="67" r="18" fill="#2D7864"/>
            <path d="M52 57V67L59 71" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Floating Sticker 2 - Pink Cursor SVG */}
        <div className="horizontal-words__sticker-cursor absolute top-4 right-4 md:right-16 w-20 h-24 md:w-32 md:h-40 z-20 hover:scale-110 transition-transform cursor-pointer animate-float-reverse" data-custom-cursor="click">
          <svg viewBox="0 0 120 161" fill="none" className="w-full h-full">
            <path d="M119.534 78.3641C118.581 83.426 115.029 88.0835 110.676 90.8738C109.291 91.8257 107.917 92.7041 106.703 93.8481C105.338 95.1064 104.259 96.6507 103.057 98.3625C98.3484 105.655 89.7485 108.862 81.2834 108.544C76.2558 108.511 71.1547 106.999 71.2774 113.818C71.3346 118.814 71.0812 123.864 70.5253 128.812C70.0961 132.815 69.5443 136.978 67.566 140.549C65.1994 144.88 60.7727 147.813 55.7819 148.238C54.1878 148.393 52.5242 148.271 50.9628 148.54C48.682 148.908 47.2187 150.219 45.7718 152.193C43.8057 155.085 41.6966 158.027 38.4348 159.404C28.9888 163.497 16.7142 159.334 10.5299 151.29C7.31718 147.123 7.09647 142.412 7.98753 137.567C8.49846 134.511 7.98755 132.562 5.80486 130.319C1.92179 126.569 -0.649219 121.601 0.143744 116.04C1.35362 107.988 7.79131 102.068 12.7167 96.0746C15.4553 93.0105 15.9458 90.3917 13.1826 87.1601C7.49294 80.6601 5.04869 76.3745 5.91522 67.603C5.96019 65.4458 5.51052 63.5052 4.5418 61.581C3.45046 59.4198 2.0485 57.3158 1.37816 54.9544C-1.5321 45.9255 3.58538 35.6219 11.8338 31.3893C13.665 30.4538 15.6433 29.8491 17.6666 29.6203C21.1859 29.2894 24.8972 29.9553 28.159 28.2721C30.2967 27.2794 32.4099 25.5675 34.748 24.587C38.0138 23.3042 41.6435 22.3073 43.6749 19.2146C44.6845 17.8501 45.4734 16.2486 46.4993 14.8718C49.054 11.3256 53.17 9.51572 56.579 6.97456C59.2644 5.03396 61.6514 2.5459 64.7334 1.20587C70.374 -1.36798 77.3268 0.335663 81.5205 4.82151C83.4865 6.81522 84.7373 9.36864 85.7755 11.9425C86.5072 13.6747 87.3246 15.3661 88.3424 16.9472C89.818 19.3127 91.8331 21.4616 93.0062 24.0232C93.6847 25.4654 94.2488 27.022 95.009 28.411C95.8674 30.0248 96.9383 31.2872 98.4466 32.2881C99.9916 33.3177 101.749 34.192 103.172 35.4421C105.297 37.203 107.23 39.7441 108.285 42.3915C109.201 44.5936 109.593 46.9754 109.72 49.3409C109.846 51.3142 110.03 53.3406 110.893 55.081C111.727 56.8582 113.194 58.3208 114.522 59.7834C119.039 64.6573 120.948 71.7661 119.55 78.2783L119.534 78.3559V78.3641Z" fill="#FFE1F0"/>
            <path d="M40 40L80 80M80 40L40 80" stroke="#FF5C00" strokeWidth="6" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Scroll-Driven Horizontal Marquee Text */}
        <div className="w-full overflow-hidden my-8 py-4">
          <motion.div style={{ x: xTransform }} className="flex whitespace-nowrap items-center gap-12 sm:gap-20">
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-extrabold tracking-tighter leading-none text-black font-epilogue uppercase inline-block">
              We wanna be where the people are
            </h2>
            <span className="text-4xl sm:text-6xl text-[#FF5C00]">✦</span>
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-extrabold tracking-tighter leading-none text-black font-epilogue uppercase inline-block">
              We wanna be where the people are
            </h2>
            <span className="text-4xl sm:text-6xl text-[#4B69F0]">✦</span>
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-extrabold tracking-tighter leading-none text-black font-epilogue uppercase inline-block">
              We wanna be where the people are
            </h2>
          </motion.div>
        </div>

        {/* Bottom Copy & Arrow Vector Illustrations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end mt-12 md:mt-20 pt-10 border-t border-black/10">
          <div>
            <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-snug block mb-4 font-epilogue">
              Audiences are more scattered
            </span>
            <div className="w-48 sm:w-64 h-auto text-black my-2 pointer-events-none animate-svg-draw">
              <svg viewBox="0 0 386 127" fill="none" className="w-full h-full">
                <path d="M2 123C9 35.9999 84.5 17 124 25.9999C217.764 47.3635 207 115 177.5 123C105.777 142.45 110.737 1.99991 232.5 2C310.5 2.00006 366.5 79 376 118L356.5 105.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 123C9 35.9999 84.5 17 124 25.9999C217.764 47.3635 207 115 177.5 123C105.777 142.45 110.737 1.99991 232.5 2C310.5 2.00006 366.5 79 376 118L384 97" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <div className="flex flex-col md:items-end text-left md:text-right">
            <p className="text-lg sm:text-xl md:text-2xl text-neutral-800 leading-relaxed font-medium max-w-lg">
              and <strong className="text-black font-extrabold">more reachable than ever.</strong> We help brands become leaders on the channels of the new mainstream.
            </p>
            <div className="w-24 sm:w-32 h-auto text-black mt-4 pointer-events-none animate-svg-draw">
              <svg viewBox="0 0 140 127" fill="none" className="w-full h-full">
                <path d="M2.03125 2.42188C100.469 2.42188 130.156 52.4219 118.437 125.078L99.6875 107.891" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2.03125 2.42188C100.469 2.42188 130.156 52.4219 118.438 125.078L137.969 110.234" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
