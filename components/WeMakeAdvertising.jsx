'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function WeMakeAdvertising() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <section data-nav-theme="dark"  className="home-header relative min-h-screen w-full bg-brand-dark flex flex-col justify-end overflow-hidden pt-28 pb-16 px-4 md:px-12">
      {/* Background Vimeo Video Player Container */}
      <div className="home-header__video absolute inset-0 z-0 overflow-hidden">
        <div className="vimeo-player absolute inset-0 w-full h-full">
          {/* Vimeo Background Iframe */}
          <iframe
            src={`https://player.vimeo.com/video/1100291628?background=1&autoplay=1&loop=1&byline=0&title=0&muted=${isMuted ? 1 : 0}`}
            className="w-full h-full object-cover scale-125 opacity-50 pointer-events-none"
            allow="autoplay; fullscreen"
            title="Truus Video Player"
          />

          {/* Local Poster Fallback Image */}
          <img
            src="/images/686f6ace62e3e07623327aca_thumb.avif"
            alt="Truus Showreel Thumbnail"
            className="vimeo-player__placeholder absolute inset-0 w-full h-full object-cover -z-10 opacity-30"
          />

          {/* Dark Overlay Gradient */}
          <div className="home-header__video-fade absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
        </div>

        {/* Video Player Control Interface Overlay */}
        <div className="vimeo-player__interface absolute bottom-8 right-8 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md p-1.5 rounded-full border border-neutral-800 shadow-2xl">
          {/* Pause / Play Toggle */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="vimeo-player__pause w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white hover:bg-neutral-800 transition-colors"
            title={isPlaying ? "Pause" : "Play"}
            data-custom-cursor="click"
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white">
                <path d="M5.5 5.125H8.5V18.5H5.5V5.125Z" stroke="currentColor" strokeWidth="1.25" />
                <path d="M15.5 5.125H18.5V18.5H15.5V5.125Z" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white">
                <path d="M6 12V5.20128L19.3914 12L6 18.7988V12Z" stroke="currentColor" strokeWidth="1.33929" />
              </svg>
            )}
          </button>

          {/* Mute Toggle Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-bold text-white hover:bg-neutral-800 transition-colors flex items-center gap-1.5"
            data-custom-cursor="mute"
          >
            <span className="text-sm">{isMuted ? '🔇' : '🔊'}</span>
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="vimeo-player__fullscreen w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white hover:bg-neutral-800 transition-colors"
            title="Fullscreen"
            data-custom-cursor="click"
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 text-white">
              <path fillRule="evenodd" clipRule="evenodd" d="M2.5 3.95833C2.5 3.15292 3.15292 2.5 3.95833 2.5H6.875V3.75H3.95833V6.875H2.5V3.95833ZM12.5 3.125H16.0417V6.875H17.5V3.95833C17.5 3.15292 16.8471 2.5 16.0417 2.5H13.125V3.125ZM3.125 12.5H2.5V16.0417C2.5 16.8471 3.15292 17.5 3.95833 17.5H6.875V16.25H3.95833V13.125H3.125ZM16.875 12.5H17.5V16.0417C17.5 16.8471 16.8471 17.5 16.0417 17.5H13.125V16.25H16.0417V13.125H16.875Z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Container Content */}
      <div className="container relative z-10 max-w-[1400px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="home-header__content"
        >
          <div className="home-header__title">
            <h1 className="h1 is--home-header text-4xl sm:text-6xl md:text-8xl lg:text-[7.25rem] font-extrabold tracking-tighter leading-[1.02] text-white select-none">
              <span>We </span>
              <span className="is--relative relative inline-flex items-center">
                <span>make </span>
                {/* Smiley SVG Graphic */}
                <div className="home-header__smiley inline-block ml-3 w-12 h-12 md:w-20 md:h-20 animate-spin-slow">
                  <svg viewBox="0 0 112 112" fill="none" className="w-full h-full">
                    <path d="M111.541 62.9592C108.403 88.6502 88.0773 108.436 62.6077 111.616C42.0425 114.101 20.5472 104.358 9.16949 86.9346C1.7695 75.4933 -1.43764 61.4177 0.603254 47.9337C2.43243 35.7929 7.97202 24.5046 16.7153 15.84C22.5499 9.914 29.8769 5.72439 37.6449 2.94407C46.2978 0.160279 55.5548 -0.706177 64.5653 0.588288C70.5144 1.52782 76.1998 3.52519 81.6005 6.24983C93.1621 12.0401 102.332 22.1557 107.459 33.9416C111.263 43.0899 112.856 53.0941 111.551 62.8896L111.541 62.9592Z" fill="#82A0FF" />
                    <path d="M49.3772 44.0677C49.1203 45.8111 48.8184 47.5614 48.5199 49.3012C48.3671 50.2512 48.1832 51.149 47.5792 51.9006C46.7566 52.9271 45.5661 53.8632 44.2784 53.7936C43.3551 53.6161 42.1993 52.9097 42.0501 51.8763C41.4496 49.5448 40.8457 47.189 40.4083 44.8263C40.3458 44.4435 40.3319 44.0712 40.3805 43.6849C40.8456 40.6019 41.1511 37.4875 42.7512 34.7211C43.1191 34.0495 43.7092 33.5171 44.4311 33.3118C45.3717 33.0369 46.6108 32.9917 47.305 33.7538C49.155 36.3775 49.5507 40.835 49.3841 44.0051L49.3772 44.0712V44.0677Z" fill="#E6FAB9" />
                    <path d="M70.7539 45.1604C70.4381 46.7263 70.0667 48.3026 69.6988 49.865C69.3795 50.9889 69.3031 52.4191 68.2237 53.0942C67.1616 53.7971 65.735 53.3239 64.7389 52.6662C63.531 51.9111 62.9583 50.5087 62.7396 49.1377C61.8719 44.882 61.4762 40.4697 62.7743 36.2662C63.2151 34.9926 63.4997 33.1309 65.0894 32.8943C66.7277 32.7203 68.2757 33.5728 68.8311 35.1074C69.5218 36.7255 70.334 38.3262 70.2923 40.0973C70.4242 41.7467 70.872 43.4344 70.7609 45.0943L70.7505 45.1569L70.7539 45.1604Z" fill="#E6FAB9" />
                  </svg>
                </div>
              </span>{' '}
              <span><em className="font-serif italic font-normal text-brand-lime pr-2">advertising </em></span>
              <span>for </span>
              <span>the </span>
              <span>new </span>
              <span className="is--relative relative inline-block">
                {/* Star SVG Graphic */}
                <div className="home-header__star inline-block mr-2 w-10 h-10 md:w-16 md:h-16 align-middle">
                  <svg viewBox="0 0 113 113" fill="none" className="w-full h-full text-brand-pink">
                    <path d="M56.4193 0.419312L60.3791 52.4595L112.419 56.4193L60.3791 60.3791L56.4193 112.419L52.4595 60.3791L0.419312 56.4193L52.4595 52.4595L56.4193 0.419312Z" fill="currentColor" />
                  </svg>
                </div>
              </span>
              <span className="relative inline-block text-white">
                mainstream
                <svg viewBox="0 0 608 100" fill="none" className="home-header__title-line-svg absolute bottom-[-0.2em] left-0 w-full h-auto text-brand-lime">
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                    d="M322.902 98.9997C232.515 99.0422 140.637 94.7899 58.0275 80.853C31.532 76.3775 2.92086 69.1167 1.08733 58.1139C-0.222339 50.1514 13.3981 42.965 28.5701 37.4583C61.2714 25.5944 103.362 18.1423 146.239 12.7206C228.606 2.3131 316.878 -1.23755 403.155 2.36627C456.307 4.58809 509.519 9.62707 555.338 20.109C581.41 26.0728 606.777 35.279 606.999 46.8453C607.12 53.7659 597.831 60.3569 584.835 65.1939C571.839 70.0309 555.398 73.3158 538.675 76.0266C463.097 88.252 379.057 89.8891 297.011 91.3668"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h1>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
