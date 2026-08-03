'use client';

import { useState } from 'react';

export default function SuperInDeMarkt() {
  const [activeIndex, setActiveIndex] = useState(2);

  const cardsData = [
    {
      title: "Netflix Socials",
      client: "Netflix",
      image: "/images/6867e08349ee400c76db25bb_1.avif",
      theme: "bg-red-600 text-white",
      tag: "netflix"
    },
    {
      title: "Skibidi school",
      client: "Hema",
      image: "/images/6880a344675f3a6144ed04df_01_HEMA_Back2School.avif",
      theme: "bg-[#F0BEFA] text-black",
      tag: "hema"
    },
    {
      title: "super in de markt",
      client: "Jumbo",
      image: "/images/69f9ba37d4df03db9479a4e7_TRUUSxJUMBO_Gullie__groot.avif",
      videoUrl: "https://player.vimeo.com/video/1189319736?h=f672f63079",
      theme: "bg-[#FF5C00] text-black",
      tag: "jumbo"
    },
    {
      title: "Feestje bouwe? App Douwe",
      client: "Douwe Egberts",
      image: "/images/68a46f25779a71fac3a11903_SnapInsta.jpg",
      theme: "bg-[#8B0000] text-white",
      tag: "douwe egberts"
    },
    {
      title: "Ferry",
      client: "Netflix",
      image: "/images/68668b10ee9a57f9367edf77_Ferry.avif",
      theme: "bg-red-600 text-white",
      tag: "ferry"
    }
  ];

  const activeCard = cardsData[activeIndex];

  return (
    <section data-nav-theme="dark"  className="flick bg-black text-white py-24 md:py-36 px-4 relative overflow-hidden flex flex-col items-center justify-center min-h-screen">
      <div className="container max-w-[1400px] mx-auto flex flex-col items-center relative z-10">
        
        {/* Fanned Cards Stack Deck */}
        <div className="flick-group relative w-full flex items-center justify-center min-h-[420px] sm:min-h-[500px] md:min-h-[560px] my-4">
          
          {/* Left White Scribble SVG */}
          <div className="flick-group__blob-scribble-svg absolute left-2 sm:left-12 md:left-24 top-8 w-16 sm:w-24 md:w-32 h-auto text-white pointer-events-none z-0 opacity-90">
            <svg viewBox="0 0 80 109" fill="none" className="w-full h-full">
              <path d="M11.1056 107.429C11.1056 107.429 41.3921 75.9563 1.85536 45.3846C39.6893 67.1983 37.5729 21.5813 34.6647 13.925C40.0573 22.0799 70.3664 2.85966 78.508 1.48835" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Right Lime Starburst Blob SVG */}
          <div className="flick-group__blob-back-svg absolute right-0 sm:right-6 md:right-16 top-1/2 -translate-y-1/2 w-[280px] sm:w-[380px] md:w-[460px] h-auto pointer-events-none z-0">
            <svg viewBox="0 0 449 458" fill="none" className="w-full h-full text-brand-lime">
              <path d="M404.776 223.259C398.804 258.396 403.743 292.836 415.688 327.792C416.361 329.723 417.484 333.136 416.339 334.169L416.226 334.281C415.328 335.201 413.218 335.089 410.638 334.664C398.922 332.748 387.123 331.066 375.467 329.697C341.312 325.688 307.014 329.243 273.203 335.914C244.595 341.562 216.516 349.034 189.043 358.948C162.247 368.618 139.756 384.341 123.639 407.723C116.892 417.514 111.411 427.674 105.86 438.006C104.996 439.616 104.041 441.258 103.048 442.84C102.055 444.423 100.372 446.549 98.7185 446.128C97.108 445.717 97.4332 443.238 97.5927 441.976C98.4112 435.539 99.4187 429.07 100.569 422.665C103.42 406.828 107.037 391.077 109.923 375.147C112.59 360.418 114.739 345.589 116.143 330.686C117.439 316.924 117.818 303.084 117.785 289.288C117.752 275.492 116.848 261.705 115.08 247.997C112.879 230.89 109.091 213.987 103.228 197.683C95.2758 175.57 82.5273 156.402 65.6151 140.231C50.5658 125.845 32.7483 115.176 13.9167 106.634C8.42345 104.143 2.76632 101.993 0.22238 95.8329C-0.781682 93.402 0.812497 90.9575 2.87321 89.6582C4.93393 88.3589 7.46083 88.2046 9.87702 88.3377C18.6651 88.8213 27.4243 89.606 36.1983 90.5239C61.4235 93.1619 86.6341 96.6579 111.758 100.868C137.954 105.259 164.084 110.158 190.23 115.304C216.376 120.45 242.537 125.844 268.698 131.238C294.86 136.632 321.021 142.026 347.183 147.42" stroke="currentColor" fill="currentColor" opacity="0.35" />
            </svg>
          </div>

          {/* Fanned Stack Cards Container */}
          <div className="relative flex items-center justify-center z-10 scale-90 sm:scale-100 transition-transform">
            
            {cardsData.map((card, idx) => {
              const offset = idx - activeIndex;
              const isCenter = idx === activeIndex;

              let rotateDeg = offset * 6.5;
              let translateX = offset * 55;
              let translateY = Math.abs(offset) * 12;
              let zIndex = 30 - Math.abs(offset) * 5;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className="flick-card absolute transition-all duration-500 ease-out cursor-pointer group select-none"
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotateDeg}deg) ${isCenter ? 'scale(1.06)' : 'scale(0.92)'}`,
                    zIndex: zIndex,
                    opacity: Math.abs(offset) > 2 ? 0.4 : 1,
                  }}
                  data-custom-cursor="click"
                >
                  <div className={`relative w-[180px] sm:w-[230px] md:w-[270px] aspect-[9/14] rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl transition-all ${
                    isCenter ? 'border-4 border-white shadow-[0_20px_50px_rgba(0,0,0,0.8)]' : 'border border-neutral-700 brightness-90 hover:brightness-100'
                  }`}>
                    {/* Active Card Vimeo Video Player or Poster Image */}
                    {isCenter && card.videoUrl ? (
                      <div className="w-full h-full relative overflow-hidden bg-black">
                        <iframe
                          src={`${card.videoUrl}&background=1&autoplay=1&loop=1&byline=0&title=0&muted=1`}
                          className="w-full h-full object-cover pointer-events-none scale-125 opacity-90"
                          allow="autoplay; fullscreen"
                          title={card.title}
                        />
                        {/* Fallback image behind iframe while loading */}
                        <img
                          src={card.image}
                          alt={card.title}
                          className="absolute inset-0 w-full h-full object-cover -z-10"
                        />
                      </div>
                    ) : (
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}

                    {/* Top Right White 360 Badge (Only on active card) */}
                    {isCenter && (
                      <div className="absolute top-4 right-4 bg-white/95 text-black px-2.5 py-1 rounded-full text-[11px] font-bold shadow-md flex items-center gap-1 z-20 pointer-events-none">
                        <span>✦</span> 360
                      </div>
                    )}

                    {/* Overlapping Pink 100 Sticker (Only on active card) */}
                    {isCenter && (
                      <div className="flick-group__sticker absolute bottom-6 -left-5 w-16 h-16 sm:w-20 sm:h-20 z-30 pointer-events-none transform -rotate-12">
                        <img
                          src="/images/684a76f0f486e2d3e8505187_100.svg"
                          alt="100 sticker"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    {/* Center Tag Badge at bottom edge of active card */}
                    {isCenter && (
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                        <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider ${card.theme} shadow-lg border border-black`}>
                          {card.tag}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom Title & View Project Link */}
        <div className="flick-group__bottom text-center mt-12 md:mt-16 flex flex-col items-center">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4 lowercase font-epilogue">
            {activeCard.title}
          </h3>

          <a
            href={activeCard.videoUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="draw-btn relative inline-flex flex-col items-center text-white font-bold text-base md:text-lg tracking-wide group hover:text-brand-lime transition-colors"
            data-custom-cursor="click"
          >
            <span>View project</span>
            <svg viewBox="0 0 169 10" fill="none" className="draw-btn__svg w-full mt-1 text-white group-hover:text-brand-lime transition-colors">
              <path d="M1 6.5661C56.3941 3.06082 112.187 1.20095 168 0.999878" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
              <path d="M32.1313 8.63371C68.2147 6.92799 104.462 6.13378 140.695 6.25107" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
