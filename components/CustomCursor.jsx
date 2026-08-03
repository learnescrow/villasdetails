'use client';

import { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default'); // 'default', 'click', 'drag', 'home', 'mute'
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target.closest('[data-custom-cursor]');
      if (target) {
        const type = target.getAttribute('data-custom-cursor');
        setCursorType(type);
      } else if (e.target.closest('a, button, [role="button"]')) {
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

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-50 transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
      }}
    >
      {cursorType === 'default' && (
        <div className="w-4 h-4 bg-brand-lime rounded-full mix-blend-difference" />
      )}

      {cursorType === 'click' && (
        <div className="bg-brand-pink text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-black transform scale-110">
          Click
        </div>
      )}

      {cursorType === 'drag' && (
        <div className="bg-brand-lime text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-black transform scale-110">
          Drag
        </div>
      )}

      {cursorType === 'home' && (
        <div className="bg-brand-blue text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-black transform scale-110">
          to Home
        </div>
      )}

      {cursorType === 'mute' && (
        <div className="bg-brand-pink text-black text-xs font-bold px-3.5 py-2 rounded-full shadow-xl flex items-center gap-1">
          <span>🔊</span> Mute
        </div>
      )}
    </div>
  );
}
