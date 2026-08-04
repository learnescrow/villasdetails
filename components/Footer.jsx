'use client';
//File  : components/Footer.jsx
import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function Footer() {
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const footerRef = useRef(null);

  const villas = [
    { name: "villa serena", location: "Ubud, Bali", link: "#" },
    { name: "villa azzurra", location: "Amalfi Coast, Italy", link: "#" },
    { name: "villa mirador", location: "Marbella, Spain", link: "#" }
  ];

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  const logoOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  // Wordmark rises and settles as the footer scrolls into view
  const logoY = useTransform(scrollYProgress, [0.2, 0.7], [40, 0]);

  return (
    <footer data-nav-theme="dark" ref={footerRef} className="footer bg-[#F2EFE9] px-4 py-8 md:px-8 md:py-12 text-white font-sans relative">
      
      {/* Giant Blue Footer Card matching uploaded screenshot */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="footer__tile max-w-[1500px] mx-auto bg-[#4B69F0] rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-12 md:p-14 relative overflow-hidden shadow-2xl"
      >
        
        {/* Top Info Grid - 2 Columns on md screen, 3 Columns on lg screen matching uploaded screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-16 md:mb-24 relative z-20">
          
          {/* Column 1: our villas */}
          <div className="flex flex-col items-start gap-4">
            <span className="bg-white text-black px-3.5 py-1 rounded-full text-xs font-extrabold tracking-tight uppercase whitespace-nowrap shadow-sm">
              our villas
            </span>
            <div className="flex flex-col items-start gap-3">
              {villas.map((villa) => (
                <a
                  key={villa.name}
                  href={villa.link}
                  className="group flex flex-col items-start"
                  data-custom-cursor="click"
                >
                  <span className="text-2xl sm:text-3xl font-black tracking-tight text-white group-hover:opacity-85 transition-opacity font-epilogue border-b-2 border-white/40 pb-0.5">
                    {villa.name}
                  </span>
                  <span className="text-xs text-white/75 font-medium mt-1">
                    {villa.location}
                  </span>
                </a>
              ))}
            </div>
            <p className="text-xs text-white/80 font-medium max-w-xs">
              want to rent out your home?{' '}
              <a href="mailto:hosts@truus.co" className="underline underline-offset-2 font-bold">
                become a host
              </a>
            </p>
          </div>

          {/* Column 2: rentals office */}
          <div className="flex flex-col items-start gap-3">
            <span className="bg-white text-black px-3.5 py-1 rounded-full text-xs font-extrabold tracking-tight uppercase whitespace-nowrap shadow-sm">
              rentals office
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-epilogue leading-tight m-0">
              papaverhof 21<br />
              1032 LX amsterdam
            </h3>
            <p className="text-sm text-white/85 font-medium max-w-xs">
              check-in desk open daily 09:00 – 20:00 CET
            </p>
            <a
              href="https://maps.app.goo.gl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-bold text-base mt-2 underline underline-offset-4 hover:opacity-80 transition-opacity"
              data-custom-cursor="click"
            >
              Google Maps
            </a>
          </div>

          {/* Column 3: bookings (Placed below Column 1 on md screen, 3rd col on lg screen) */}
          <div className="flex flex-col items-start gap-2 md:col-span-1 lg:col-span-1 mt-4 md:mt-0">
            <span className="bg-white text-black px-3.5 py-1 rounded-full text-xs font-extrabold tracking-tight uppercase whitespace-nowrap shadow-sm">
              bookings
            </span>

            <a
              href="mailto:stay@truus.co"
              className="text-2xl sm:text-3xl font-black tracking-tight text-white hover:opacity-85 transition-opacity font-epilogue border-b-2 border-white/40 pb-0.5"
              data-custom-cursor="click"
            >
              stay@truus.co
            </a>

            <a
              href="https://wa.me/31202101042"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl sm:text-3xl font-black tracking-tight text-white hover:opacity-85 transition-opacity font-epilogue border-b-2 border-white/40 pb-0.5"
              data-custom-cursor="click"
            >
              check availability*
            </a>

            <p className="text-xs text-white/80 font-medium mt-1 max-w-xs">
              *whatsapp us for last minute dates, long stays and group bookings.
            </p>

            {/* Social Icons (LinkedIn, Instagram, TikTok) */}
            <div className="flex items-center gap-2.5 mt-4">
              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/20 hover:bg-white text-white hover:text-[#4B69F0] flex items-center justify-center transition-all p-2 hover:scale-110"
                data-custom-cursor="click"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9z"/>
                </svg>
              </a>
              
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/20 hover:bg-white text-white hover:text-[#4B69F0] flex items-center justify-center transition-all p-2 hover:scale-110"
                data-custom-cursor="click"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              
              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/20 hover:bg-white text-white hover:text-[#4B69F0] flex items-center justify-center transition-all p-2 hover:scale-110"
                data-custom-cursor="click"
                title="TikTok"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Giant "truus" Handwritten Logo & Animated Sticker Badges matching md screen screenshot */}
        <div className="relative w-full pt-12 pb-4 flex items-center justify-center min-h-[220px] sm:min-h-[280px]">
          
          {/* Giant Villas Wordmark */}
          <motion.div
            style={{ opacity: logoOpacity, y: logoY }}
            className="w-full text-[#F0EBE6] pointer-events-none flex items-center justify-center"
          >
            {/* SVG text so the wordmark always scales to the full card width */}
            <svg
              viewBox="0 0 680 300"
              className="footer__wordmark w-full h-auto overflow-visible"
              role="img"
              aria-label="villas"
            >
              <text
                x="340"
                y="235"
                textAnchor="middle"
                textLength="660"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="Lora, serif"
                fontStyle="italic"
                fontWeight="500"
                fontSize="300"
                fill="currentColor"
              >
                villas
              </text>
            </svg>
          </motion.div>

          {/* Old truus lettering — kept for reference, git has the original too
          <motion.div className="w-full text-[#F0EBE6] pointer-events-none">
            <svg viewBox="0 0 1368 304" fill="none" className="w-full h-auto">
              <motion.path
                d="M64.5673 100.333L31.6022 100.333C24.1418 100.333 16.8004 98.0158 10.8622 93.4291C5.80406 89.5263 1.12647 83.6199 0.175091 74.889C-1.70387 57.6445 11.6947 57.4031 32.9262 57.4031C35.4235 57.4031 37.9288 57.5399 40.4262 57.5399L86.8136 57.5399L109.615 15.8972C109.615 15.8972 114.189 5.43627 132.424 1.33235C139.988 -0.373589 147.821 -0.397729 155.439 1.01048C155.439 1.01048 185.566 7.69745 174.586 32.0956L163.217 56.3892L254.446 56.3892C271.055 56.3892 280.284 72.2094 272.126 83.3061C271.919 83.5877 271.729 83.8855 271.483 84.151C256.483 100.583 216.764 100.341 216.764 100.341L143.191 100.341L110.915 164.869C107.68 171.315 105.286 178.179 103.986 185.292C101.512 198.827 101.941 217.472 119.874 225.269C149.557 238.169 187.128 198.666 187.128 198.666L279.816 113.257C287.585 106.103 296.766 100.655 306.819 97.6215C321.335 93.2359 340.3 92.8416 352.414 113.063C352.414 113.063 376.515 109.507 388.677 108.203C405.286 106.417 422.657 109.129 428.793 128.103C434.93 147.078 420.778 161.997 420.778 161.997L385.482 200.976C385.482 200.976 369.935 217.174 378.64 222.952C386.473 228.158 420.746 236.157 468.592 188.318C478.17 179 492.805 162.584 499.155 154.344C512.118 137.518 547.485 91.9565 591.803 106.127C591.803 106.127 612.734 110.818 599.779 135.048L571.785 185.309C569.644 189.155 567.995 193.275 567.044 197.58C565.569 204.219 565.252 212.901 571.285 218.333C571.285 218.333 591.193 237.058 635.123 192.881L673.503 151.882C679.711 145.251 687.226 139.988 695.646 136.746C703.035 133.897 711.954 132.231 720.62 135.04C720.62 135.04 743.191 138.403 741.138 175.524L741.138 198.658C741.138 198.658 738.815 235.32 790.157 203.285C790.157 203.285 826.349 183.353 866.529 131.563C866.529 131.563 885.477 101.733 927.361 104.928C931.682 105.258 935.955 106.191 939.951 107.897C945.588 110.311 952.509 113.981 954.69 123.613C955.142 125.593 954.824 129.721 951.796 134.927L949.956 138.379C944.74 148.18 940.522 154.497 935.036 164.145C931.349 170.631 928.21 176.916 923.286 187.039C919.893 194.015 909.705 213.577 924.658 220.634C942.782 229.188 969.317 209.546 983.936 195.182L1022.69 154.698C1022.69 154.698 1048.13 124.595 1070.57 133.881C1070.57 133.881 1098.1 141.63 1092.23 189.404C1092.23 189.404 1089.15 213.843 1102.49 217.166C1115.81 220.49 1153.32 214.728 1189.12 181.309C1217.27 155.028 1232.86 135.032 1238.25 127.685C1241.32 123.5 1244.71 119.565 1248.47 116.025C1259.64 105.507 1281.5 89.6792 1308.21 94.5315C1313.57 95.5052 1318.34 98.6757 1321.04 103.48C1324.2 109.121 1325.75 118.141 1319.07 131.571C1319.07 131.571 1389.65 190.515 1360.11 239.15C1340.13 272.046 1292.06 299.341 1252.7 303.719C1230.75 306.157 1202.42 292.332 1195.96 278.484C1195.96 278.484 1190.99 269.825 1199.38 261.134C1210.63 249.482 1224.45 239.158 1224.45 239.158C1224.45 239.158 1247.56 222.316 1266.65 236.004C1268.57 237.38 1270.69 238.45 1272.92 239.182C1278.6 241.057 1286.83 241.299 1285.74 226.324C1285.27 219.87 1283.17 213.658 1279.85 208.138C1274.18 198.723 1265.18 187.296 1255.24 179C1255.24 179 1129.85 317.342 1048.92 283.102C1048.92 283.102 1022.53 272.987 1020.41 229.888C1020.41 229.888 939.674 301.61 891.605 301.61C843.537 301.61 825.628 275.088 822.068 241.46C822.068 241.46 753.466 291.198 710.361 291.198C679.829 291.198 674.05 271.998 667.041 228.73C667.041 228.73 594.222 308.957 529.108 299.293C463.994 289.628 469.837 242.61 469.837 242.61C469.837 242.61 396.201 306.39 330.762 302.761C330.762 302.761 294.895 302.544 283.177 277.751C272.768 255.743 282.678 236.801 295.434 218.317C311.711 194.731 315.952 190.555 315.952 190.555C315.952 190.555 330.072 174.823 323.928 168.579C318.355 162.914 308.135 168.482 300.58 174.115C295.886 177.616 291.621 181.671 287.784 186.113C269.866 206.858 176.814 308.667 81.1292 302.761C-25.3773 296.187 25.2121 177.213 36.6762 154.698"
                fill="currentColor"
              />
            </svg>
          </motion.div>
          */}

          {/* Sticker 1: BAM (Orange starburst on left side) */}
          <motion.div
            initial={{ scale: 0, y: 40, opacity: 0, rotate: -25 }}
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: -15 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            className="hidden absolute top-[40%] left-[-1%] md:top-[42%] md:left-[0%] w-14 sm:w-18 md:w-22 z-30 cursor-pointer animate-float-slow hover:scale-125 transition-transform"
            data-custom-cursor="click"
          >
            <Image
              src="/images/684a770ce7588a79d7cae693_bam.svg"
              alt="BAM Sticker"
              width={100}
              height={100}
              className="w-full h-auto drop-shadow-lg"
            />
          </motion.div>

          {/* Sticker 2: Dark Red Heart (Top Center above logo) */}
          <motion.div
            initial={{ scale: 0, y: 40, opacity: 0, rotate: -15 }}
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
            className="hidden absolute top-[35%] left-[36%] md:top-[38%] md:left-[38%] w-14 sm:w-16 md:w-20 z-30 cursor-pointer animate-float-slow hover:scale-125 transition-transform"
            data-custom-cursor="click"
          >
            <svg viewBox="0 0 162 129" fill="none" className="w-full h-auto drop-shadow-lg">
              <path d="M10.1528 57.7842C13.8476 61.4711 17.7562 64.9797 21.1302 68.9873C28.2623 77.7035 33.945 87.869 41.4336 96.4189C46.2886 102.22 51.7853 107.456 57.5868 112.299C67.9266 120.916 79.9851 129.046 93.889 128.721C101.009 128.511 108.074 126.856 115.036 125.656C123.594 124.072 132.239 122.504 139.779 117.989C152.475 110.323 157.92 95.7536 159.151 81.5289C159.769 75.2878 160.268 68.9754 160.925 62.663C162.264 51.4758 161.472 39.453 156.181 29.6557C149.402 16.623 134.789 7.87516 120.049 7.73656C112.842 7.66924 105.868 9.61364 98.748 10.2314C88.0479 11.3086 77.1853 8.84143 66.596 6.99999C59.7569 5.76444 53.3297 4.14081 46.7322 2.44985C42.0474 1.30538 37.0221 0.255956 32.266 1.0757C27.9376 1.78059 24.2349 4.39426 21.0668 7.33265C15.2019 12.8609 9.83999 19.803 5.38489 26.7133C-2.62242 38.8946 -0.0404305 47.7256 10.0934 57.7248L10.1449 57.7763L10.1528 57.7842Z" fill="#8B0000" />
            </svg>
          </motion.div>

          {/* Sticker 3: Pink 100 (Top right side above logo) */}
          <motion.div
            initial={{ scale: 0, y: 40, opacity: 0, rotate: -20 }}
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: 12 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 }}
            className="hidden absolute top-[32%] right-[2%] md:top-[34%] md:right-[3%] w-14 sm:w-18 md:w-22 z-30 cursor-pointer animate-float-slow hover:scale-125 transition-transform"
            data-custom-cursor="click"
          >
            <Image
              src="/images/684a76f0f486e2d3e8505187_100.svg"
              alt="100 Sticker"
              width={90}
              height={90}
              className="w-full h-auto drop-shadow-lg"
            />
          </motion.div>

          {/* Sticker 4: Smiley Face (Placed over 'r' on logo) */}
          <motion.div
            initial={{ scale: 0, y: 40, opacity: 0, rotate: 15 }}
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.4 }}
            className="hidden absolute bottom-[2%] left-[22%] md:left-[23%] w-16 sm:w-20 md:w-24 z-30 cursor-pointer animate-float-reverse hover:scale-125 transition-transform"
            data-custom-cursor="click"
          >
            <Image
              src="/images/684a779451033677451dfc6b_smiley.svg"
              alt="Smiley Sticker"
              width={105}
              height={105}
              className="w-full h-auto drop-shadow-lg"
            />
          </motion.div>

          {/* Sticker 5: Hands Love (Green hands placed over 'u' on logo) */}
          <motion.div
            initial={{ scale: 0, y: 40, opacity: 0, rotate: -15 }}
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: 6 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.5 }}
            className="hidden absolute bottom-[6%] left-[46%] md:left-[47%] w-14 sm:w-18 md:w-22 z-30 cursor-pointer animate-float-reverse hover:scale-125 transition-transform"
            data-custom-cursor="click"
          >
            <Image
              src="/images/684a775e6fa681bca50721f3_hands-love.svg"
              alt="Hands Love Sticker"
              width={95}
              height={95}
              className="w-full h-auto drop-shadow-lg"
            />
          </motion.div>

          {/* Sticker 6: Camera (Black camera placed over 's' on logo) */}
          <motion.div
            initial={{ scale: 0, y: 40, opacity: 0, rotate: 20 }}
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: -12 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.6 }}
            className="hidden absolute bottom-[6%] right-[10%] md:right-[12%] w-14 sm:w-18 md:w-24 z-30 cursor-pointer animate-float-reverse hover:scale-125 transition-transform"
            data-custom-cursor="click"
          >
            <Image
              src="/images/68554241c2a3d2d86af1ab96_camera.svg"
              alt="Camera Sticker"
              width={95}
              height={95}
              className="w-full h-auto drop-shadow-lg"
            />
          </motion.div>

        </div>

       

      </motion.div>

      {/* Interactive Credits Modal Drawer matching Webflow */}
      <AnimatePresence>
        {isCreditsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCreditsOpen(false)}
            className="fixed inset-0 z-[99999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F2EFE9] text-black p-8 sm:p-10 rounded-[2rem] max-w-lg w-full relative shadow-2xl border border-black/10"
            >
              <button
                onClick={() => setIsCreditsOpen(false)}
                className="absolute top-5 right-5 text-black hover:opacity-60 text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full bg-black/5"
              >
                ✕
              </button>
              <h3 className="text-3xl font-black mb-6 font-epilogue tracking-tight">credits</h3>
              <div className="flex flex-col gap-4 text-sm font-medium leading-relaxed">
                <div>
                  <h4 className="font-extrabold uppercase text-xs tracking-wider opacity-60 mb-1">Concept & Direction</h4>
                  <p className="font-bold text-base">Truus Home Rentals, Amsterdam</p>
                </div>
                <div>
                  <h4 className="font-extrabold uppercase text-xs tracking-wider opacity-60 mb-1">Typography</h4>
                  <p className="font-bold text-base">DM Sans, Epilogue, Lora</p>
                </div>
                <div>
                  <h4 className="font-extrabold uppercase text-xs tracking-wider opacity-60 mb-1">Destinations</h4>
                  <p className="text-neutral-800">
                    Bali, Amalfi Coast, Marbella, Lake Como, Algarve, Mykonos, Ibiza, Tulum, Provence, Tuscany, Santorini, Cape Town.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
