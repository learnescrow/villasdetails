'use client';

import { useState, useEffect, useRef } from 'react';

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState('default'); // 'default', 'click', 'drag', 'home', 'mute'
  const [isVisible, setIsVisible] = useState(false);
  const cursorRef = useRef(null);

  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef(null);

  useEffect(() => {
    // Hide default cursor when custom cursor is active
    document.documentElement.classList.add('custom-cursor-enabled');

    const handleMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      const target = e.target.closest('[data-custom-cursor]');
      if (target) {
        const type = target.getAttribute('data-custom-cursor');
        if (type) setCursorType(type);
      } else if (e.target.closest('a, button, [role="button"], input, select, textarea')) {
        setCursorType('click');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth Lerp Animation Loop
    const render = () => {
      // Lerp formula: current + (target - current) * easeFactor
      const ease = 0.22;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className="custom-cursor pointer-events-none fixed top-0 left-0 z-[99999] will-change-transform select-none"
    >
      {/* 1. Mute Cursor Type */}
      {cursorType === 'mute' && (
        <div className="cursor-mute relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center animate-in fade-in zoom-in-75 duration-200">
          <svg viewBox="0 0 166 170" fill="none" className="cursor-mute__bg-svg w-full h-full text-[#82A0FF]">
            <path
              d="M149.641 82.9313C147.433 95.9844 149.259 108.779 153.674 121.766C153.923 122.483 153.915 124.134 153.874 124.176C153.542 124.518 152.761 124.476 151.824 124.293C148.188 123.617 144.885 122.791 141.249 122.299C130.476 121.34 119.561 122.875 109.693 127.612C101.194 131.449 95.4749 136.262 90.0467 143.81C83.8715 150.858 81.174 157.889 80.4685 167.306C80.2776 170.684 78.7504 170.934 77.2232 167.706C74.1356 161.409 71.546 154.636 67.3462 149.015C63.2211 143.752 58.7972 138.455 53.535 134.393C50.6383 132.241 47.9574 129.789 44.8864 127.879C43.3094 126.887 41.5083 126.303 39.9147 125.385C34.3786 121.54 27.971 119.213 21.5468 117.328C15.1807 115.21 8.54067 114.042 1.83427 113.567C0.489666 113.533 -0.647434 113.425 0.423266 111.957C1.41927 110.689 2.43187 109.488 3.31997 108.128C5.68547 104.575 7.90157 100.839 8.83117 96.5683C9.37897 93.7992 10.2671 91.0718 10.375 88.2443C10.3252 81.6218 8.64857 74.8324 4.74757 69.4277C2.16627 65.8996 3.43617 65.0989 7.43677 65.1656C14.3922 65.1656 21.1318 63.364 27.722 61.2121C34.196 59.2687 40.919 57.659 46.4302 53.547C52.9706 49.0931 59.3118 44.1721 64.3167 38C65.5119 36.5153 66.2672 34.7304 67.313 33.1457C69.0643 30.7269 71.0978 28.4832 72.293 25.6974C73.9364 22.2611 74.7581 18.391 75.7209 14.7044C76.3434 12.1355 77.0655 9.56653 77.3477 6.93087C77.7544 5.36282 76.7252 -0.275484 78.4682 -0.000241284C79.4559 0.216617 80.7175 2.25175 81.4728 3.35272C83.2739 5.99672 85.1165 8.62403 86.7848 11.3598C88.8432 14.9713 92.1549 17.5069 95.1927 20.1842C96.9606 21.7523 98.4878 23.704 100.413 25.1469C102.314 26.5982 104.455 27.6575 106.53 28.8252C112.897 32.9038 120.043 35.1641 127.106 37.6997C129.903 38.784 132.833 39.4429 135.796 39.8432C144.586 41.0526 153.351 42.971 162.232 42.9543C164.257 43.0127 167.735 42.579 164.954 45.7818C156.115 56.8666 151.948 69.5027 149.632 82.9229L149.641 82.9313Z"
              fill="currentColor"
            />
          </svg>
          <div className="mute is--custom-cursor absolute inset-0 flex items-center justify-center text-black">
            <svg viewBox="0 0 54 54" fill="none" className="w-8 h-8">
              <path d="M12.3818 8.50039C12.8934 7.92803 13.7447 7.84041 14.3584 8.26992L14.501 8.41738L52.001 41.9174L52.1201 42.0141C52.6204 42.5885 52.6243 43.4317 52.1182 43.9984C51.6007 44.5775 50.7353 44.6609 50.1201 44.2143L50.001 44.1176L44.999 39.6488C44.2681 40.687 43.4506 41.6601 42.5557 42.5551C41.9699 43.1407 41.0203 43.1408 40.4346 42.5551C39.8493 41.9693 39.8492 41.0197 40.4346 40.434C41.2902 39.5783 42.0647 38.6412 42.7451 37.6361L37.8271 33.2416C37.2776 34.1931 36.6101 35.068 35.8389 35.8393C35.2532 36.4247 34.3035 36.4246 33.7178 35.8393C33.1321 35.2534 33.132 34.3029 33.7178 33.7172C34.452 32.9828 35.0644 31.1879 35.5273 31.1879L29 25.3559V43.4994C28.9999 44.0475 28.7004 44.5517 28.2197 44.8148C27.7389 45.0778 27.1531 45.0583 26.6914 44.7631L14.6846 37.0785C14.6042 37.0272 14.5104 36.9995 14.415 36.9994H8.5C6.56706 36.9994 5.0001 35.4323 5 33.4994V20.4994C5.00017 18.5666 6.56711 16.9994 8.5 16.9994H14.415C14.5105 16.9994 14.6042 16.9718 14.6846 16.9203L17.5225 15.1029L12.501 10.6176L12.3916 10.5102C11.8788 9.94899 11.8646 9.07956 12.3818 8.50039Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      )}

      {/* 2. Drag Cursor Type */}
      {cursorType === 'drag' && (
        <div className="cursor-drag animate-in fade-in zoom-in-75 duration-200">
          <div className="bg-[#F0BEFA] text-black px-4 py-1.5 rounded-full border border-black shadow-2xl font-extrabold text-xs uppercase tracking-wider whitespace-nowrap">
            Drag
          </div>
        </div>
      )}

      {/* 3. Click Cursor Type */}
      {cursorType === 'click' && (
        <div className="cursor-click animate-in fade-in zoom-in-75 duration-200">
          <div className="bg-[#F0BEFA] text-black px-4 py-1.5 rounded-full border border-black shadow-2xl font-extrabold text-xs uppercase tracking-wider whitespace-nowrap">
            Click
          </div>
        </div>
      )}

      {/* 4. Home Cursor Type */}
      {cursorType === 'home' && (
        <div className="cursor-home animate-in fade-in zoom-in-75 duration-200">
          <div className="bg-[#F0BEFA] text-black px-4 py-1.5 rounded-full border border-black shadow-2xl font-extrabold text-xs uppercase tracking-wider whitespace-nowrap">
            to Home
          </div>
        </div>
      )}

      {/* 5. Default Cursor Dot */}
      {cursorType === 'default' && (
        <div className="w-3.5 h-3.5 bg-white rounded-full mix-blend-difference shadow-md animate-in fade-in duration-150" />
      )}
    </div>
  );
}
