// 'use client';

// import { useState } from 'react';
// import { motion } from 'framer-motion';

// export default function CallUsIfYouNeed() {
//   const [hoveredIndex, setHoveredIndex] = useState(null);

//   const cards = [
//     {
//       title: "brand",
//       bg: "bg-[#2D7864] text-white",
//       stickerSvg: (
//         <svg viewBox="0 0 156 126" fill="none" className="w-full h-full">
//           <path d="M141.7 42.5C136.2 38.8 132.8 33.1 127 30C120.3 26.4 112 28.2 105.8 24.1C102 21.6 100.1 16.9 97 13.7C90.2 6.7 78.5 7.1 69.8 11.2C64.6 13.6 60.5 18 55.4 20.6C47.8 24.5 38.6 23.3 31.4 28.1C25.4 32.1 23 39 19.3 45C15 52 7.7 57.3 5.4 65.5C2.6 75.4 7.6 85.3 12.8 93.3C16.8 99.4 21.9 105 28.3 108.5C36 112.7 45.4 111.4 53.6 114.7C58.8 116.8 62.7 121.2 67.8 123.4C77.4 127.6 88.5 125.6 97.4 120.7C103.8 117.2 108.6 111.7 115.1 108.6C122.9 104.9 132.1 106 139.7 101.4C146.4 97.3 148.9 89.2 151.7 82.2C154.9 74.2 159.9 66 156.9 57.5C154.2 49.9 147.2 46.2 141.7 42.5Z" fill="#1C1D1E" stroke="#1C1D1E" strokeWidth="6" />
//           <path d="M50 50C50 44.5 54.5 40 60 40H96C101.5 40 106 44.5 106 50V86C106 91.5 101.5 96 96 96H60C54.5 96 50 91.5 50 86V50Z" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
//           <circle cx="78" cy="68" r="14" stroke="#FFFFFF" strokeWidth="6" />
//           <circle cx="94" cy="52" r="3" fill="#FFFFFF" />
//         </svg>
//       ),
//       stickerClass: "w-28 sm:w-36 -top-10 -right-2 transform rotate-6",
//       items: [
//         "Brand Strategy",
//         "360° Creative",
//         "Art Direction",
//         "Copywriting",
//         "Editing",
//         "Motion Graphics",
//         "DTP"
//       ],
//       defaultRotate: -3,
//       defaultY: 12,
//       baseZ: 10
//     },
//     {
//       title: "social",
//       bg: "bg-[#7B96FF] text-black",
//       stickerSvg: (
//         <svg viewBox="0 0 125 110" fill="none" className="w-full h-full">
//           <path d="M20 30C20 18.9 28.9 10 40 10H85C96 10 105 18.9 105 30V80C105 91.1 96 100 85 100H40C28.9 100 20 91.1 20 80V30Z" fill="#FFF275" stroke="#1C1D1E" strokeWidth="5" />
//           <path d="M40 30H85M40 45H70" stroke="#1C1D1E" strokeWidth="5" strokeLinecap="round" />
//           <circle cx="62.5" cy="75" r="8" fill="#1C1D1E" />
//         </svg>
//       ),
//       stickerClass: "w-24 sm:w-32 -top-8 -left-4 transform -rotate-12",
//       items: [
//         "Social Media Strategy",
//         "Social Media Creation",
//         "TikTok/Social Shoots",
//         "Influencer Campaigns",
//         "Scheduling Support",
//         "Community Management",
//         "Social Listening"
//       ],
//       defaultRotate: 4,
//       defaultY: -8,
//       baseZ: 20
//     },
//     {
//       title: "activations",
//       bg: "bg-[#FF5C00] text-black",
//       stickerSvg: (
//         <svg viewBox="0 0 127 127" fill="none" className="w-full h-full">
//           <circle cx="63.5" cy="63.5" r="55" fill="#6C8DFF" stroke="#1C1D1E" strokeWidth="6" />
//           <circle cx="45" cy="50" r="7" fill="#FFFFFF" />
//           <circle cx="82" cy="50" r="7" fill="#FFFFFF" />
//           <path d="M40 75C40 75 52 90 63.5 90C75 90 87 75 87 75" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//       ),
//       stickerClass: "w-24 sm:w-32 -top-10 right-10 transform rotate-12",
//       items: [
//         "Activation Strategy",
//         "Event Planning",
//         "Art Direction",
//         "Production"
//       ],
//       defaultRotate: -2,
//       defaultY: -24,
//       baseZ: 30
//     },
//     {
//       title: "video production",
//       bg: "bg-[#9E1B44] text-white",
//       stickerSvg: (
//         <svg viewBox="0 0 145 125" fill="none" className="w-full h-full">
//           <rect x="25" y="25" width="95" height="75" rx="20" fill="#E6FAB9" stroke="#1C1D1E" strokeWidth="5" />
//           <circle cx="72.5" cy="62.5" r="22" stroke="#1C1D1E" strokeWidth="5" />
//           <path d="M72.5 50V62.5L80 70" stroke="#1C1D1E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//       ),
//       stickerClass: "w-24 sm:w-32 -top-10 right-4 transform -rotate-6",
//       items: [
//         "Campaign video",
//         "Branded content",
//         "Social content",
//         "Marketing material"
//       ],
//       defaultRotate: 5,
//       defaultY: -12,
//       baseZ: 40
//     },
//     {
//       title: "with partners",
//       bg: "bg-[#F0BEFA] text-black",
//       stickerSvg: (
//         <svg viewBox="0 0 143 124" fill="none" className="w-full h-full">
//           <path d="M71.5 110C71.5 110 15 75 15 42C15 25 28 12 45 12C57 12 66 19 71.5 28C77 19 86 12 98 12C115 12 128 25 128 42C128 75 71.5 110 71.5 110Z" fill="#8B1E3F" stroke="#FFFFFF" strokeWidth="6" />
//           <path d="M45 28L52 35M105 28L98 35" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
//         </svg>
//       ),
//       stickerClass: "w-24 sm:w-32 -top-10 -right-2 transform rotate-12",
//       items: [
//         "PR/Journalism",
//         "3D / VFX",
//         "food styling",
//         "Photography"
//       ],
//       defaultRotate: -4,
//       defaultY: 16,
//       baseZ: 50
//     }
//   ];

//   return (
//     <section data-nav-theme="light"  className="services bg-[#F2EFE9] text-black py-20 md:py-36 px-4 md:px-8 relative overflow-hidden font-sans">
//       <div className="container max-w-[1400px] mx-auto flex flex-col items-center">
        
//         {/* Title Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//           className="services__row-title text-center max-w-3xl mb-16 md:mb-24"
//         >
//           <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-black font-epilogue">
//             call us if you{' '}
//             <span className="relative inline-block">
//               <em className="font-serif italic font-normal text-black">need:</em>
//               <div className="services__line-svg absolute -bottom-3 left-0 w-full text-black pointer-events-none animate-svg-draw">
//                 <svg viewBox="0 0 178 12" fill="none" className="w-full h-full">
//                   <path d="M1 9.5C59.3 4.2 118.2 2.2 177 1.8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
//                   <path d="M34 11C72.1 8.8 110.4 7.8 148.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
//                 </svg>
//               </div>
//             </span>
//           </h2>
//         </motion.div>

//         {/* 5 Overlapping Capability Cards Showcase */}
//         <div className="services__row-cards flex items-stretch justify-center relative w-full pt-10 pb-16 px-2 overflow-x-auto md:overflow-visible">
//           <div className="flex items-stretch justify-center relative scale-90 sm:scale-100 transition-transform min-h-[520px]">
            
//             {cards.map((card, idx) => {
//               const isHovered = hoveredIndex === idx;

//               let translateX = 0;
//               let rotate = card.defaultRotate;
//               let translateY = card.defaultY;
//               let zIndex = card.baseZ;

//               if (hoveredIndex !== null) {
//                 if (isHovered) {
//                   rotate = 0;
//                   translateY = -12;
//                   zIndex = 70;
//                 } else if (idx < hoveredIndex) {
//                   translateX = -50;
//                 } else if (idx > hoveredIndex) {
//                   translateX = 50;
//                 }
//               }

//               const marginClass = idx === 0 ? '' : '-ml-12 sm:-ml-16 md:-ml-20';

//               return (
//                 <div
//                   key={idx}
//                   onMouseEnter={() => setHoveredIndex(idx)}
//                   onMouseLeave={() => setHoveredIndex(null)}
//                   className={`services-card__wrap relative flex-shrink-0 w-[200px] sm:w-[240px] md:w-[270px] ${marginClass} transition-all duration-500 ease-out cursor-pointer`}
//                   style={{
//                     transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
//                     zIndex: zIndex
//                   }}
//                   data-custom-cursor="click"
//                 >
//                   <div className={`services-card ${card.bg} rounded-3xl p-6 sm:p-8 h-full min-h-[380px] sm:min-h-[440px] md:min-h-[480px] ${
//                     isHovered ? 'shadow-[0_30px_70px_rgba(0,0,0,0.4)] ring-2 ring-black/20' : 'shadow-2xl'
//                   } flex flex-col justify-between relative border border-black/10 transition-shadow duration-500`}>
                    
//                     {/* Top Sticker SVG */}
//                     <div className={`absolute z-30 pointer-events-none transition-transform duration-500 ${card.stickerClass} ${
//                       isHovered ? 'scale-125 rotate-6' : ''
//                     }`}>
//                       {card.stickerSvg}
//                     </div>

//                     <div>
//                       {/* Header */}
//                       <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-4">
//                         {card.title}
//                       </h3>

//                       {/* Bullet List */}
//                       <ul className="space-y-3 mt-4">
//                         {card.items.map((item, itemIdx) => (
//                           <li key={itemIdx} className="flex items-center gap-2.5 font-bold text-sm sm:text-base leading-tight">
//                             <span className="text-current text-xs">✦</span>
//                             <span>{item}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                   </div>
//                 </div>
//               );
//             })}

//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }

'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const cards = [
  {
    title: "brand",
    bg: "bg-[#2D7864] text-white",
    stickerSvg: (
      <svg viewBox="0 0 156 126" fill="none" className="w-full h-full">
        <path d="M141.7 42.5C136.2 38.8 132.8 33.1 127 30C120.3 26.4 112 28.2 105.8 24.1C102 21.6 100.1 16.9 97 13.7C90.2 6.7 78.5 7.1 69.8 11.2C64.6 13.6 60.5 18 55.4 20.6C47.8 24.5 38.6 23.3 31.4 28.1C25.4 32.1 23 39 19.3 45C15 52 7.7 57.3 5.4 65.5C2.6 75.4 7.6 85.3 12.8 93.3C16.8 99.4 21.9 105 28.3 108.5C36 112.7 45.4 111.4 53.6 114.7C58.8 116.8 62.7 121.2 67.8 123.4C77.4 127.6 88.5 125.6 97.4 120.7C103.8 117.2 108.6 111.7 115.1 108.6C122.9 104.9 132.1 106 139.7 101.4C146.4 97.3 148.9 89.2 151.7 82.2C154.9 74.2 159.9 66 156.9 57.5C154.2 49.9 147.2 46.2 141.7 42.5Z" fill="#1C1D1E" stroke="#1C1D1E" strokeWidth="6" />
        <path d="M50 50C50 44.5 54.5 40 60 40H96C101.5 40 106 44.5 106 50V86C106 91.5 101.5 96 96 96H60C54.5 96 50 91.5 50 86V50Z" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <circle cx="78" cy="68" r="14" stroke="#FFFFFF" strokeWidth="6" />
        <circle cx="94" cy="52" r="3" fill="#FFFFFF" />
      </svg>
    ),
    stickerClass: "w-24 sm:w-28 -top-8 -right-2 transform rotate-6",
    items: [
      "Brand Strategy",
      "360° Creative",
      "Art Direction",
      "Copywriting",
      "Editing",
      "Motion Graphics",
      "DTP"
    ],
    defaultRotate: -3,
    defaultY: 12,
    baseZ: 10
  },
  {
    title: "social",
    bg: "bg-[#7B96FF] text-black",
    stickerSvg: (
      <svg viewBox="0 0 125 110" fill="none" className="w-full h-full">
        <path d="M20 30C20 18.9 28.9 10 40 10H85C96 10 105 18.9 105 30V80C105 91.1 96 100 85 100H40C28.9 100 20 91.1 20 80V30Z" fill="#FFF275" stroke="#1C1D1E" strokeWidth="5" />
        <path d="M40 30H85M40 45H70" stroke="#1C1D1E" strokeWidth="5" strokeLinecap="round" />
        <circle cx="62.5" cy="75" r="8" fill="#1C1D1E" />
      </svg>
    ),
    stickerClass: "w-20 sm:w-24 -top-6 -left-2 transform -rotate-12",
    items: [
      "Social Media Strategy",
      "Social Media Creation",
      "TikTok/Social Shoots",
      "Influencer Campaigns",
      "Scheduling Support",
      "Community Management",
      "Social Listening"
    ],
    defaultRotate: 4,
    defaultY: -8,
    baseZ: 20
  },
  {
    title: "activations",
    bg: "bg-[#FF5C00] text-black",
    stickerSvg: (
      <svg viewBox="0 0 127 127" fill="none" className="w-full h-full">
        <circle cx="63.5" cy="63.5" r="55" fill="#6C8DFF" stroke="#1C1D1E" strokeWidth="6" />
        <circle cx="45" cy="50" r="7" fill="#FFFFFF" />
        <circle cx="82" cy="50" r="7" fill="#FFFFFF" />
        <path d="M40 75C40 75 52 90 63.5 90C75 90 87 75 87 75" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    stickerClass: "w-20 sm:w-24 -top-8 right-6 transform rotate-12",
    items: [
      "Activation Strategy",
      "Event Planning",
      "Art Direction",
      "Production"
    ],
    defaultRotate: -2,
    defaultY: -24,
    baseZ: 30
  },
  {
    title: "video production",
    bg: "bg-[#9E1B44] text-white",
    stickerSvg: (
      <svg viewBox="0 0 145 125" fill="none" className="w-full h-full">
        <rect x="25" y="25" width="95" height="75" rx="20" fill="#E6FAB9" stroke="#1C1D1E" strokeWidth="5" />
        <circle cx="72.5" cy="62.5" r="22" stroke="#1C1D1E" strokeWidth="5" />
        <path d="M72.5 50V62.5L80 70" stroke="#1C1D1E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    stickerClass: "w-20 sm:w-24 -top-8 right-4 transform -rotate-6",
    items: [
      "Campaign video",
      "Branded content",
      "Social content",
      "Marketing material"
    ],
    defaultRotate: 5,
    defaultY: -12,
    baseZ: 40
  },
  {
    title: "with partners",
    bg: "bg-[#F0BEFA] text-black",
    stickerSvg: (
      <svg viewBox="0 0 143 124" fill="none" className="w-full h-full">
        <path d="M71.5 110C71.5 110 15 75 15 42C15 25 28 12 45 12C57 12 66 19 71.5 28C77 19 86 12 98 12C115 12 128 25 128 42C128 75 71.5 110 71.5 110Z" fill="#8B1E3F" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M45 28L52 35M105 28L98 35" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
    stickerClass: "w-20 sm:w-24 -top-8 -right-2 transform rotate-12",
    items: [
      "PR/Journalism",
      "3D / VFX",
      "Food styling",
      "Photography"
    ],
    defaultRotate: -4,
    defaultY: 16,
    baseZ: 50
  }
];

// Sub-component for individual mobile stacking card
function MobileCard({ card, index, totalCards }) {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start']
  });

  // Calculate dynamic scale down when scrolling past top
  const scaleProgress = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1 - (totalCards - index) * 0.03]
  );

  return (
    <div
      ref={containerRef}
      className="h-[75vh] flex items-start justify-center sticky top-20"
      style={{ zIndex: card.baseZ }}
    >
      <motion.div
        style={{
          scale: scaleProgress,
          rotate: `${card.defaultRotate}deg`
        }}
        className={`w-full max-w-[320px] ${card.bg} rounded-[32px] p-6 shadow-2xl relative border border-black/10 min-h-[420px] flex flex-col justify-between`}
      >
        {/* Sticker SVG */}
        <div className={`absolute z-30 pointer-events-none ${card.stickerClass}`}>
          {card.stickerSvg}
        </div>

        <div>
          <h3 className="text-2xl font-black tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-4">
            {card.title}
          </h3>

          <ul className="space-y-3 mt-4">
            {card.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-center gap-2.5 font-extrabold text-sm leading-tight">
                <span className="text-current text-xs">✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default function CallUsIfYouNeed() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section data-nav-theme="light" className="services bg-[#F2EFE9] text-black py-16 md:py-36 px-4 md:px-8 relative overflow-hidden font-sans">
      <div className="container max-w-[1400px] mx-auto flex flex-col items-center">
        
        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="services__row-title text-center max-w-3xl mb-12 md:mb-24"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-black font-epilogue">
            call us if you{' '}
            <span className="relative inline-block">
              <em className="font-serif italic font-normal text-black">need:</em>
              <div className="services__line-svg absolute -bottom-3 left-0 w-full text-black pointer-events-none">
                <svg viewBox="0 0 178 12" fill="none" className="w-full h-full">
                  <path d="M1 9.5C59.3 4.2 118.2 2.2 177 1.8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M34 11C72.1 8.8 110.4 7.8 148.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </span>
          </h2>
        </motion.div>

        {/* --- SMALL MOBILE STACKING (< 640px) --- */}
        <div className="block sm:hidden w-full relative">
          {cards.map((card, idx) => (
            <MobileCard key={idx} card={card} index={idx} totalCards={cards.length} />
          ))}
        </div>

        {/* --- MD SCREEN GRID LAYOUT (640px - 1023px) matching uploaded screenshot --- */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 gap-6 md:gap-8 max-w-2xl mx-auto w-full pt-4 pb-12">
          {/* Card 1: brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`w-full ${cards[0].bg} rounded-[28px] p-6 shadow-xl relative border border-black/10 min-h-[380px] flex flex-col justify-between transform -rotate-[3deg] hover:rotate-0 transition-transform duration-300`}
            data-custom-cursor="click"
          >
            <div className="absolute -top-7 -right-2 w-20 pointer-events-none z-30">
              {cards[0].stickerSvg}
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-3">
                {cards[0].title}
              </h3>
              <ul className="space-y-2.5 mt-3">
                {cards[0].items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-center gap-2 font-extrabold text-sm leading-tight">
                    <span className="text-current text-xs">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 2: social */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`w-full ${cards[1].bg} rounded-[28px] p-6 shadow-xl relative border border-black/10 min-h-[380px] flex flex-col justify-between transform rotate-[4deg] hover:rotate-0 transition-transform duration-300`}
            data-custom-cursor="click"
          >
            <div className="absolute -top-7 -right-2 w-20 pointer-events-none z-30">
              {cards[1].stickerSvg}
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-3">
                {cards[1].title}
              </h3>
              <ul className="space-y-2.5 mt-3">
                {cards[1].items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-center gap-2 font-extrabold text-sm leading-tight">
                    <span className="text-current text-xs">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 3: activations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`w-full ${cards[2].bg} rounded-[28px] p-6 shadow-xl relative border border-black/10 min-h-[380px] flex flex-col justify-between transform -rotate-[2deg] hover:rotate-0 transition-transform duration-300`}
            data-custom-cursor="click"
          >
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-20 pointer-events-none z-30">
              {cards[2].stickerSvg}
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-3">
                {cards[2].title}
              </h3>
              <ul className="space-y-2.5 mt-3">
                {cards[2].items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-center gap-2 font-extrabold text-sm leading-tight">
                    <span className="text-current text-xs">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 4: video production */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`w-full ${cards[3].bg} rounded-[28px] p-6 shadow-xl relative border border-black/10 min-h-[380px] flex flex-col justify-between transform rotate-[3deg] hover:rotate-0 transition-transform duration-300`}
            data-custom-cursor="click"
          >
            <div className="absolute -top-7 -right-2 w-20 pointer-events-none z-30">
              {cards[3].stickerSvg}
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-3">
                {cards[3].title}
              </h3>
              <ul className="space-y-2.5 mt-3">
                {cards[3].items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-center gap-2 font-extrabold text-sm leading-tight">
                    <span className="text-current text-xs">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 5: with partners (Centered alone on Row 3) */}
          <div className="col-span-2 flex justify-center mt-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`w-full max-w-[300px] ${cards[4].bg} rounded-[28px] p-6 shadow-xl relative border border-black/10 min-h-[360px] flex flex-col justify-between transform rotate-[3deg] hover:rotate-0 transition-transform duration-300`}
              data-custom-cursor="click"
            >
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-20 pointer-events-none z-30">
                {cards[4].stickerSvg}
              </div>
              <div>
                <h3 className="text-2xl font-black tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-3">
                  {cards[4].title}
                </h3>
                <ul className="space-y-2.5 mt-3">
                  {cards[4].items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center gap-2 font-extrabold text-sm leading-tight">
                      <span className="text-current text-xs">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

        </div>

        {/* --- DESKTOP VIEW (Original Spread Layout) --- */}
        <div className="hidden lg:flex services__row-cards items-stretch justify-center relative w-full pt-10 pb-16 px-2">
          <div className="flex items-stretch justify-center relative min-h-[520px]">
            {cards.map((card, idx) => {
              const isHovered = hoveredIndex === idx;

              let translateX = 0;
              let rotate = card.defaultRotate;
              let translateY = card.defaultY;
              let zIndex = card.baseZ;

              if (hoveredIndex !== null) {
                if (isHovered) {
                  rotate = 0;
                  translateY = -12;
                  zIndex = 70;
                } else if (idx < hoveredIndex) {
                  translateX = -50;
                } else if (idx > hoveredIndex) {
                  translateX = 50;
                }
              }

              const marginClass = idx === 0 ? '' : '-ml-16 md:-ml-20';

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`services-card__wrap relative flex-shrink-0 w-[240px] md:w-[270px] ${marginClass} transition-all duration-500 ease-out cursor-pointer`}
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
                    zIndex: zIndex
                  }}
                >
                  <div className={`services-card ${card.bg} rounded-[32px] p-6 sm:p-8 h-full min-h-[440px] md:min-h-[480px] ${
                    isHovered ? 'shadow-[0_30px_70px_rgba(0,0,0,0.4)] ring-2 ring-black/20' : 'shadow-2xl'
                  } flex flex-col justify-between relative border border-black/10 transition-shadow duration-500`}>
                    
                    {/* Sticker SVG */}
                    <div className={`absolute z-30 pointer-events-none transition-transform duration-500 ${card.stickerClass} ${
                      isHovered ? 'scale-125 rotate-6' : ''
                    }`}>
                      {card.stickerSvg}
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-4">
                        {card.title}
                      </h3>

                      <ul className="space-y-3 mt-4">
                        {card.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-center gap-2.5 font-bold text-sm sm:text-base leading-tight">
                            <span className="text-current text-xs">✦</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}