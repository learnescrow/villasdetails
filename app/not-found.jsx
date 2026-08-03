'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1C1D1E] text-white flex flex-col justify-between overflow-x-hidden selection:bg-[#82A0FF] selection:text-black">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Main 404 Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center relative py-20 px-4 md:px-8 my-auto min-h-[70vh]">
        
        {/* Periwinkle Background Blob SVG */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] md:w-[650px] h-auto pointer-events-none opacity-20 text-[#82A0FF]">
          <svg viewBox="0 0 404 474" fill="currentColor" className="w-full h-full">
            <path d="M404 184.722V184.884C403.091 209.438 394.748 233.366 380.75 253.538C372.609 266.421 363.762 279.183 352.147 289.178C347.359 295.499 341.4 300.587 334.896 305.11C331.078 307.473 327.543 310.138 323.826 312.642C318.978 315.368 313.908 317.791 308.757 319.891C301.707 322.698 293.728 222.799 286.375 324.132C285.588 324.293 284.598 324.515 284.093 325.061C283.204 325.929 283.608 327.342 283.972 328.413C285.224 331.845 286.456 335.197 287.81 338.428C291.244 345.637 293.264 353.29 294.132 361.266C295.728 374.734 292.981 388.142 288.092 400.621C282.113 414.958 270.862 426.387 259.105 436.18C244.481 446.337 228.785 455.02 212.12 461.239C205.979 464.026 199.515 465.964 192.95 467.418C189.072 468.872 185.315 470.164 181.174 470.548C172.367 471.578 163.782 474.142 154.793 474.001C143.218 474.041 131.361 472.486 120.735 467.681C118.291 466.731 116.11 465.298 114.231 463.48C110.514 460.028 106.252 456.999 103.525 452.617C96.7983 441.188 95.9701 426.831 98.3739 414.09C99.7677 406.538 100.354 398.723 102.798 391.373C105.383 384.487 108.292 377.783 110.979 370.898C112.615 367.142 109.686 367.748 107.323 368.697C98.0911 372.008 88.9001 375.744 79.2243 377.42C70.9423 379.318 62.4381 378.369 54.1763 377.42C50.2575 377.218 46.3185 376.713 42.6017 375.502C32.3603 372.352 23.3915 365.607 15.9983 357.974C9.19094 349.069 4.60555 338.711 2.44414 327.746C-0.606055 317.307 -0.424255 306.12 0.787745 295.377C0.706945 269.41 14.8873 237.728 31.6331 218.08C36.9255 210.246 44.2985 203.946 52.0351 198.595C57.8729 195.586 63.3673 191.628 69.9727 190.134C78.6991 188.761 87.6073 187.549 96.3741 188.7C107.787 191.022 119.2 194.495 129.421 200.129C141.178 208.428 134.532 194.354 132.734 188.842C128.129 176.181 125.523 162.914 122.048 149.91C120.291 141.712 119.362 133.373 118.614 125.033C117.463 119.076 117.059 113.059 116.675 107.021C116.11 95.2895 117.968 83.6383 118.816 72.0074C121.422 60.4775 124.412 49.0687 129.603 38.3061C142.794 10.1375 175.215 -19.6264 198.707 16.9827C205.232 29.6838 210.221 43.6369 212.443 57.7717C212.868 63.7487 214.282 69.6247 214.827 75.6017C214.989 80.6902 214.908 85.7788 215.191 90.8673C215.271 101.428 214.948 112.049 214.908 122.63C215.009 124.407 211.817 139.309 216.645 132.282C223.715 119.985 228.684 106.416 237.148 94.9058C241.915 88.5451 246.965 82.3258 252.338 76.47C255.389 73.8248 258.196 71.7853 260.843 68.6353C271.145 61.366 282.396 52.4005 295.809 56.4188C318.009 65.6468 285.992 116.613 278.417 130.162C275.71 135.008 272.942 139.895 269.569 144.317C267.468 147.225 269.064 147.184 271.367 145.791C282.032 139.612 293.304 134.18 305.303 131.131C323.826 123.862 344.471 121.822 364.044 125.518C372.124 128.345 379.861 132.181 386.527 137.633C391.557 141.45 394.243 147.083 396.93 152.636C399.718 156.473 400.667 161.097 401.616 165.741C402.849 171.92 404.02 178.523 403.899 184.742L404 184.722Z" fill="currentColor"></path></svg>
        </div>

        {/* Floating Animated Brand Stickers around 404 Content */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 left-6 sm:left-16 md:left-28 w-16 sm:w-20 pointer-events-none z-20"
        >
          <Image
            src="/images/684a770ce7588a79d7cae693_bam.svg"
            alt="BAM Sticker"
            width={80}
            height={80}
            className="w-full h-auto drop-shadow-xl transform -rotate-12"
          />
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-16 right-6 sm:right-16 md:right-28 w-16 sm:w-20 pointer-events-none z-20"
        >
          <Image
            src="/images/684a779451033677451dfc6b_smiley.svg"
            alt="Smiley Sticker"
            width={80}
            height={80}
            className="w-full h-auto drop-shadow-xl transform rotate-12"
          />
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-16 left-8 sm:left-24 w-14 sm:w-18 pointer-events-none z-20"
        >
          <Image
            src="/images/684a775e6fa681bca50721f3_hands-love.svg"
            alt="Hands Love Sticker"
            width={75}
            height={75}
            className="w-full h-auto drop-shadow-xl transform rotate-6"
          />
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="absolute bottom-20 right-8 sm:right-24 w-14 sm:w-18 pointer-events-none z-20"
        >
          <Image
            src="/images/68554241c2a3d2d86af1ab96_camera.svg"
            alt="Camera Sticker"
            width={75}
            height={75}
            className="w-full h-auto drop-shadow-xl transform -rotate-12"
          />
        </motion.div>

        {/* Central 404 Card Content */}
        <div className="relative z-10 text-center max-w-xl mx-auto flex flex-col items-center">
          
          {/* Tag Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-[#FFE1F0] text-black text-xs sm:text-sm font-extrabold uppercase px-4 py-1.5 rounded-full border border-black shadow-md mb-6 inline-block"
          >
            oops! page not found
          </motion.div>

          {/* Giant Animated 404 Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-7xl sm:text-9xl font-extrabold tracking-tighter text-white font-epilogue leading-none mb-4"
          >
            4<span className="text-[#FF5C00] font-serif italic font-normal">0</span>4
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-2xl sm:text-4xl font-bold tracking-tight text-white/90 font-epilogue leading-tight mb-4"
          >
            this page got lost in{' '}
            <span className="relative inline-block text-[#82A0FF]">
              <em className="font-serif italic font-normal">space.</em>
              <div className="absolute -bottom-2 left-0 w-full text-[#82A0FF] pointer-events-none">
                <svg viewBox="0 0 132 5" fill="none" className="w-full h-auto">
                  <path d="M1 2.08377C44.3458 3.90451 87.9791 5.71442 131 1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm sm:text-base text-neutral-300 font-medium max-w-md mx-auto mb-10 leading-relaxed"
          >
            The link you clicked might be broken, or the page may have been removed. Let&apos;s get you back on track!
          </motion.p>

          {/* Interactive Navigation CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
          >
            {/* Primary Action: Home */}
            <Link
              href="/"
              className="w-full sm:w-auto bg-[#4B69F0] text-white hover:bg-white hover:text-black font-extrabold text-base px-8 py-4 rounded-full border-2 border-[#4B69F0] hover:border-white transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group"
              data-custom-cursor="click"
            >
              <span>take me home</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 group-hover:translate-x-1 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>

            {/* Secondary Action: Contact */}
            <a
              href="mailto:hello@truus.co"
              className="w-full sm:w-auto bg-transparent text-white hover:bg-white/10 font-bold text-base px-8 py-4 rounded-full border-2 border-white/30 transition-all duration-300 flex items-center justify-center"
              data-custom-cursor="click"
            >
              contact support
            </a>
          </motion.div>

        </div>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
