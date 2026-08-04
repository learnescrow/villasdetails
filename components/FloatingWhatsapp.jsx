'use client';
//File : components/FloatingWhatsapp.jsx
//Floating booking button — sits above the page, opens a prefilled WhatsApp chat
import { useState, useEffect } from 'react';

const WHATSAPP_NUMBER = '31202101042';
const MESSAGE = "Hi! I'd like to book a villa. Could you tell me what's available?";

export default function FloatingWhatsapp() {
  const [visible, setVisible] = useState(false);

  // Appears once the hero is behind you, so it never covers the opening headline
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book a villa on WhatsApp"
      data-custom-cursor="click"
      className={`floating-whatsapp fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[120] flex items-center gap-3 h-14 pl-4 pr-5 rounded-full bg-[#25D366] text-black shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:scale-105 hover:shadow-[0_14px_40px_rgba(0,0,0,0.45)] transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <span className="relative flex items-center justify-center w-8 h-8">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-black/15 animate-ping" />
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 relative">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.16c-.24.68-1.4 1.3-1.95 1.35-.5.05-.98.24-3.3-.69-2.78-1.1-4.55-3.93-4.69-4.11-.14-.19-1.12-1.49-1.12-2.84s.71-2.02.96-2.29c.25-.28.55-.35.73-.35h.53c.17 0 .4-.6.62.48.24.57.8 1.98.87 2.13.7.14.12.31.02.5-.9.19-.14.31-.28.47l-.42.49c-.14.14-.28.29-.12.57.16.28.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.44.12.6-.07.17-.19.7-.81.88-1.09.19-.28.37-.24.62-.14.25.09 1.61.76 1.89.9.28.14.46.21.53.33.07.11.07.66-.17 1.34z" />
        </svg>
      </span>
      <span className="text-sm font-extrabold tracking-tight whitespace-nowrap">
        book on whatsapp
      </span>
    </a>
  );
}
