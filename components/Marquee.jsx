'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';

// Local image imports from images folder
import fistbumpSticker from '@/images/684a771ffad423c560f26204_fistbumb.svg';
import smileySticker from '@/images/684a779451033677451dfc6b_smiley.svg';
import bamSticker from '@/images/684a770ce7588a79d7cae693_bam.svg';

export default function Marquee() {
  const containerRef = useRef(null);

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
      {/* Top spacing / Sticker layer */}
      <div className="w-full relative z-20">
        {/* Floating Sticker 1 - Green Digital Watch SVG */}
        <div className="horizontal-words__sticker-watch absolute top-2 left-4 md:left-12 w-16 h-20 md:w-24 md:h-32 hover:scale-110 transition-transform cursor-pointer animate-float-slow" data-custom-cursor="click">
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 104 134" fill="none" className="w-full h-full">
            <path d="M102.369 108.557C98.1432 118.675 89.4469 121.518 79.9347 124.888C76.1885 126.151 72.4937 127.755 68.6287 128.523C65.5437 129.038 62.2688 128.781 59.1561 129.418C55.8217 130.012 52.7051 131.395 49.3985 132.088C44.2028 133.299 38.3854 133.485 33.075 132.369C20.5215 129.383 9.82922 119.744 4.43557 108.184C1.15662 101.052 0.115111 91.8055 1.24374 84.0279C1.84963 80.0559 3.31487 76.2661 4.58209 72.504C6.26513 67.4668 7.52444 62.1009 7.52048 56.7745C7.5086 52.9451 6.37602 49.3691 5.35431 45.5714C4.51873 42.5023 3.77028 39.4056 3.10498 36.3008C2.20604 32.214 1.64767 27.9649 2.76837 23.8701C4.34053 17.5934 9.59953 12.0532 16.205 11.3641C20.1453 10.8929 24.0697 12.3423 27.808 13.7402C30.4494 14.6431 33.2413 16.342 35.6411 17.3716C38.4488 18.5676 40.5199 17.328 41.8268 14.5401C43.1534 11.9304 43.9771 8.97225 45.7987 6.61995C49.8103 0.980782 57.9641 -1.39923 64.13 1.95497C67.0605 3.4598 69.4009 6.00615 72.1017 7.81591C74.2045 9.29302 76.4974 10.4969 78.4734 12.1443C84.271 16.7974 85.269 23.9454 82.5444 30.7884C80.996 35.3504 74.8579 42.1539 79.9981 46.011C80.7267 46.5733 81.59 47.0485 82.4058 47.5198C85.5264 49.2306 88.6311 51.967 90.4725 55.2182C92.3971 58.5724 92.9991 62.1761 94.8207 65.463C95.8107 67.4034 97.074 69.2567 97.8621 71.3081C99.1491 75.082 99.4659 79.1134 100.757 82.8992C102.008 86.5267 102.305 90.364 102.864 94.134C103.727 99.0762 104.559 103.563 102.396 108.481L102.361 108.565L102.369 108.557Z" fill="#E6FAB9"></path>
            <path d="M89.4665 98.4901C84.7184 93.3499 88.4765 96.1496 89.0586 91.3461C89.1537 89.1997 88.5676 86.788 87.0628 85.2158C86.2747 84.3723 85.2292 83.8456 84.156 83.4377C83.1343 82.9269 84.0966 81.8022 84.354 81.0696C84.8213 80.0954 85.3124 79.1569 85.6094 78.1154C86.2945 75.771 85.356 74.1632 83.3838 73.0306C81.974 72.0485 80.485 71.0902 78.5882 70.813C77.8357 70.7298 77.7961 70.3457 78.1288 69.7635C82.3621 61.8473 78.3743 58.4377 70.9135 56.0814C67.2267 55.032 63.4606 55.2063 59.7144 55.5587C54.9939 55.8874 50.3646 56.8338 45.6758 57.4793C43.3592 57.6853 40.5515 57.2576 38.9872 55.3488C38.2942 54.4301 38.0091 53.2737 37.5378 52.2164C36.4845 49.9235 35.5499 47.5633 34.8925 45.1159C34.0569 41.7142 33.3679 38.2769 31.9264 35.0652C30.9166 32.9545 30.1642 30.6695 28.7662 28.7687C26.9961 26.4639 24.2993 25.165 21.3569 25.2442C20.153 25.3868 19.4838 24.2423 18.5809 23.6641C14.7871 21.0029 11.9952 26.9233 12.815 30.028C13.6822 33.9643 14.4901 37.8927 15.4841 41.7895C16.9295 46.4861 18.4106 51.3095 18.8224 56.228C18.8502 56.9329 18.7789 57.6378 18.6482 58.3347C17.8324 62.2552 18.0581 66.3539 16.581 70.1477C16.2127 70.9595 16.6048 71.8862 16.4345 72.7019C15.6346 75.0027 14.3634 77.157 13.6228 79.4895C12.7952 81.8379 11.9952 84.2694 11.5755 86.7563C11.3379 88.8037 11.5874 90.8708 11.7656 92.9341C11.9873 94.823 12.015 96.7397 12.4507 98.593C13.1833 101.638 14.5891 104.482 16.3078 107.198C19.0521 111.337 22.7509 114.695 26.8337 117.538C27.4158 117.867 28.1405 117.788 28.7346 118.096C29.7167 118.714 30.6433 119.542 31.7482 119.95C36.0488 121.554 42.2741 121.443 46.6777 120.049C48.7013 119.348 50.8279 118.932 52.7446 117.958C55.2038 116.552 57.5482 113.97 60.5064 115.994C61.7261 116.809 63.2943 116.889 64.712 116.964C65.3218 116.952 65.9475 116.782 66.5257 116.485C67.8959 115.748 69.1948 114.988 70.5531 114.287C71.6936 113.602 73.0916 114.196 74.3113 113.721C75.0122 113.515 75.6814 113.198 76.3388 112.885C78.2555 111.939 80.4296 111.297 82.477 110.493C85.8312 109.186 88.9438 107.476 90.2269 103.896C90.9555 102.094 90.0228 100.011 89.5299 98.5534L89.4784 98.494L89.4665 98.4901Z" fill="#A0325A"></path>
          </svg>
        </div>

        {/* Floating Sticker 2 - Pink Cursor SVG */}
        <div className="horizontal-words__sticker-cursor absolute top-2 right-4 md:right-12 w-16 h-20 md:w-24 md:h-32 hover:scale-110 transition-transform cursor-pointer animate-float-reverse" data-custom-cursor="click">
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 120 161" fill="none" className="w-full h-full">
            <path d="M119.534 78.3641C118.581 83.426 115.029 88.0835 110.676 90.8738C109.291 91.8257 107.917 92.7041 106.703 93.8481C105.338 95.1064 104.259 96.6507 103.057 98.3625C98.3484 105.655 89.7485 108.862 81.2834 108.544C76.2558 108.511 71.1547 106.999 71.2774 113.818C71.3346 118.814 71.0812 123.864 70.5253 128.812C70.0961 132.815 69.5443 136.978 67.566 140.549C65.1994 144.88 60.7727 147.813 55.7819 148.238C54.1878 148.393 52.5242 148.271 50.9628 148.54C48.682 148.908 47.2187 150.219 45.7718 152.193C43.8057 155.085 41.6966 158.027 38.4348 159.404C28.9888 163.497 16.7142 159.334 10.5299 151.29C7.31718 147.123 7.09647 142.412 7.98753 137.567C8.49846 134.511 7.98755 132.562 5.80486 130.319C1.92179 126.569 -0.649219 121.601 0.143744 116.04C1.35362 107.988 7.79131 102.068 12.7167 96.0746C15.4553 93.0105 15.9458 90.3917 13.1826 87.1601C7.49294 80.6601 5.04869 76.3745 5.91522 67.603C5.96019 65.4458 5.51052 63.5052 4.5418 61.581C3.45046 59.4198 2.0485 57.3158 1.37816 54.9544C-1.5321 45.9255 3.58538 35.6219 11.8338 31.3893C13.665 30.4538 15.6433 29.8491 17.6666 29.6203C21.1859 29.2894 24.8972 29.9553 28.159 28.2721C30.2967 27.2794 32.4099 25.5675 34.748 24.587C38.0138 23.3042 41.6435 22.3073 43.6749 19.2146C44.6845 17.8501 45.4734 16.2486 46.4993 14.8718C49.054 11.3256 53.17 9.51572 56.579 6.97456C59.2644 5.03396 61.6514 2.5459 64.7334 1.20587C70.374 -1.36798 77.3268 0.335663 81.5205 4.82151C83.4865 6.81522 84.7373 9.36864 85.7755 11.9425C86.5072 13.6747 87.3246 15.3661 88.3424 16.9472C89.818 19.3127 91.8331 21.4616 93.0062 24.0232C93.6847 25.4654 94.2488 27.022 95.009 28.411C95.8674 30.0248 96.9383 31.2872 98.4466 32.2881C99.9916 33.3177 101.749 34.192 103.172 35.4421C105.297 37.203 107.23 39.7441 108.285 42.3915C109.201 44.5936 109.593 46.9754 109.72 49.3409C109.846 51.3142 110.03 53.3406 110.893 55.081C111.727 56.8582 113.194 58.3208 114.522 59.7834C119.039 64.6573 120.948 71.7661 119.55 78.2783L119.534 78.3559V78.3641Z" fill="#FFE1F0"></path>
          </svg>
        </div>
      </div>

      {/* Middle Center: Huge Marquee Display Area */}
      <div className="w-full relative my-auto py-12 flex flex-col justify-center items-center">

        {/* Curved Arrow Vector above the text */}
        <div className="absolute -top-16 sm:-top-24 md:-top-32 right-1/4 w-48 sm:w-72 md:w-[420px] pointer-events-none text-black z-10">
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 386 127" fill="none" className="w-full h-full">
            <motion.path
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              d="M2 123C9 35.9999 84.5 17 124 25.9999C217.764 47.3635 207 115 177.5 123C105.777 142.45 110.737 1.99991 232.5 2C310.5 2.00006 366.5 79 376 118L356.5 105.5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              d="M2 123C9 35.9999 84.5 17 124 25.9999C217.764 47.3635 207 115 177.5 123C105.777 142.45 110.737 1.99991 232.5 2C310.5 2.00006 366.5 79 376 118L384 97"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Draggable & Scroll-Driven Marquee Container */}
        <div className="w-full overflow-hidden cursor-grab active:cursor-grabbing py-6">
          <motion.div 
            style={{ x: xTransform }} 
            drag="x"
            dragConstraints={{ left: -1200, right: 400 }}
            className="flex whitespace-nowrap items-center gap-12 sm:gap-20 md:gap-28"
          >
            {/* Sentence 1 */}
            <div className="relative inline-flex items-center">
              <h2 className="display horizontal-words__h2 text-[12vw] md:text-[14.5vw] font-black tracking-tighter leading-none text-black font-epilogue lowercase inline-block">
                we wanna be wh
              </h2>

              {/* Thumbs-up sticker with pink "drag" badge placed directly over "wanna" */}
              <div className="absolute top-[5%] left-[26%] z-30 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <Image 
                  src={fistbumpSticker} 
                  alt="thumbs up sticker" 
                  width={130} 
                  height={130} 
                  className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 drop-shadow-md hover:scale-110 transition-transform" 
                />
                <span className="bg-[#F0BEFA] text-black text-xs md:text-sm font-bold px-2 py-0.5 rounded-full border border-black/20 -mt-2 uppercase tracking-wider shadow-sm">
                  drag
                </span>
              </div>

              <h2 className="display horizontal-words__h2 text-[12vw] md:text-[14.5vw] font-black tracking-tighter leading-none text-black font-epilogue lowercase inline-block ml-4">
                ere the people are
              </h2>
            </div>

            <Image src={smileySticker} alt="smiley" width={100} height={100} className="w-16 h-16 md:w-24 md:h-24 animate-spin-slow inline-block" />

            {/* Sentence 2 */}
            <div className="relative inline-flex items-center">
              <h2 className="display horizontal-words__h2 text-[12vw] md:text-[14.5vw] font-black tracking-tighter leading-none text-black font-epilogue lowercase inline-block">
                we wanna be where the people are
              </h2>
            </div>

            <Image src={bamSticker} alt="bam" width={100} height={100} className="w-16 h-16 md:w-24 md:h-24 inline-block" />

            {/* Sentence 3 */}
            <div className="relative inline-flex items-center">
              <h2 className="display horizontal-words__h2 text-[12vw] md:text-[14.5vw] font-black tracking-tighter leading-none text-black font-epilogue lowercase inline-block">
                we wanna be where the people are
              </h2>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Bottom Copy Text: Centered */}
      <div className="horizontal-words__bottom-text w-full max-w-2xl mx-auto text-center z-20 pb-4">
        <p className="horizontal-words__bottom-text-l text-base sm:text-xl md:text-2xl text-neutral-900 leading-relaxed font-medium">
          Audiences are more scattered <em className="italic font-serif font-normal">and</em> more reachable than ever. We help brands become leaders on the channels of the new mainstream.
        </p>
      </div>

    </section>
  );
}


