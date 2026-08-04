
'use client';
//File : components/CallUsIfYouNeed.jsx
import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { villas } from '@/data/villas';

// Where guests can reach us — used by the contact column below the cards
const CONTACT = {
  whatsapp: '31202101042',
  email: 'stay@truus.co',
  phone: '+31 20 210 1042',
  address: ['papaverhof 21', '1032 LX amsterdam'],
  maps: 'https://maps.app.goo.gl'
};

// "€320" -> 320
const priceToNumber = (price) => Number(String(price).replace(/[^\d.]/g, '')) || 0;

const cards = [
  {
    title: "spotless",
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
      "Very clean, always",
      "Deep clean between stays",
      "Fresh hotel linen & towels",
      "Eco friendly products",
      "Sanitised kitchen & bathrooms",
      "Mid stay housekeeping",
      "Inspected before check-in"
    ],
    defaultRotate: -3,
    defaultY: 12,
    baseZ: 10
  },
  {
    title: "easy booking",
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
      "Available for online booking",
      "Live availability calendar",
      "Instant confirmation",
      "Secure online payment",
      "Free cancellation up to 48h",
      "Digital rental agreement",
      "24/7 whatsapp support"
    ],
    defaultRotate: 4,
    defaultY: -8,
    baseZ: 20
  },
  {
    title: "comfort",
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
      "Air conditioning & heating",
      "King size beds",
      "Fast fibre wifi",
      "Smart TV & streaming",
      "Fully equipped kitchen",
      "Washer & dryer"
    ],
    defaultRotate: -2,
    defaultY: -24,
    baseZ: 30
  },
  {
    title: "outdoors",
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
      "Private pool",
      "Sea or garden views",
      "Terrace & outdoor dining",
      "BBQ and sun loungers",
      "Quiet, gated grounds"
    ],
    defaultRotate: 5,
    defaultY: -12,
    baseZ: 40
  },
  {
    title: "good to know",
    bg: "bg-[#F0BEFA] text-black",
    stickerSvg: (
      <svg viewBox="0 0 143 124" fill="none" className="w-full h-full">
        <path d="M71.5 110C71.5 110 15 75 15 42C15 25 28 12 45 12C57 12 66 19 71.5 28C77 19 86 12 98 12C115 12 128 25 128 42C128 75 71.5 110 71.5 110Z" fill="#8B1E3F" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M45 28L52 35M105 28L98 35" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
    stickerClass: "w-20 sm:w-24 -top-8 -right-2 transform rotate-12",
    items: [
      "Self check-in, smart lock",
      "Free private parking",
      "Pet friendly on request",
      "Long stay discounts",
      "Airport transfer & concierge"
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
        <div className={`hidden absolute z-30 pointer-events-none ${card.stickerClass}`}>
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

// Contact tile used in the column beside the booking form
function ContactTile({ href, external, label, value, children }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="contact-tile flex items-center gap-4 bg-white rounded-3xl border border-black/10 px-5 py-4 hover:border-black hover:shadow-lg transition-all group"
      data-custom-cursor="click"
    >
      <span className="w-12 h-12 rounded-2xl bg-[#F2EFE9] text-black flex items-center justify-center shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
        {children}
      </span>

      <span className="flex flex-col min-w-0">
        <span className="text-[11px] font-extrabold capitalize tracking-tight text-neutral-500">
          {label}
        </span>
        <span className="text-sm font-bold text-black leading-snug mt-0.5 whitespace-pre-line">
          {value}
        </span>
      </span>

      {/* Arrow, keeps the row visually balanced */}
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 ml-auto shrink-0 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all">
        <path d="M5 12h13m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

// Labelled field wrapper so every input lines up the same way
function Field({ label, htmlFor, children, className = '' }) {
  return (
    <label htmlFor={htmlFor} className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-[11px] font-extrabold capitalize tracking-tight text-neutral-500">
        {label}
      </span>
      {children}
    </label>
  );
}

// Custom villa dropdown — thumbnail, price and keyboard support
function VillaSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const wrapRef = useRef(null);

  const selected = villas.find((v) => v.name === value) ?? villas[0];

  // Click outside closes the panel
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const pick = (villa) => {
    onChange(villa.name);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (!open && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown')) {
      e.preventDefault();
      setHighlight(villas.findIndex((v) => v.name === value));
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'Escape') { setOpen(false); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlight((i) => (i + 1) % villas.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setHighlight((i) => (i - 1 + villas.length) % villas.length); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(villas[highlight]); }
  };

  return (
    <div ref={wrapRef} className="villa-select relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => { setHighlight(villas.findIndex((v) => v.name === value)); setOpen((o) => !o); }}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full h-16 rounded-2xl border bg-[#FBFAF8] pl-2 pr-4 flex items-center gap-3 text-left transition-colors ${
          open ? 'border-black bg-white' : 'border-black/15 hover:border-black/40'
        }`}
        data-custom-cursor="click"
      >
        <img src={selected.images[0]} alt="" className="w-11 h-11 rounded-xl object-cover shrink-0" />
        <span className="flex flex-col min-w-0">
          <span className="text-sm font-bold text-black capitalize truncate">{selected.name}</span>
          <span className="text-[11px] font-medium text-neutral-500 truncate">
            {selected.location} · {selected.price}/night
          </span>
        </span>
        <svg viewBox="0 0 24 24" fill="none" className={`w-4 h-4 ml-auto shrink-0 text-black transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Options */}
      {open && (
        <ul
          role="listbox"
          aria-label="Choose a villa"
          className="villa-select__list absolute z-40 left-0 right-0 top-[calc(100%+0.5rem)] bg-white border border-black/10 rounded-2xl shadow-2xl p-1.5 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150"
        >
          {villas.map((villa, idx) => {
            const isSelected = villa.name === value;
            return (
              <li key={villa.name} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => pick(villa)}
                  onMouseEnter={() => setHighlight(idx)}
                  className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-colors ${
                    highlight === idx ? 'bg-[#F2EFE9]' : 'hover:bg-[#F2EFE9]'
                  }`}
                  data-custom-cursor="click"
                >
                  <img src={villa.images[0]} alt="" className="w-11 h-11 rounded-lg object-cover shrink-0" />
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-black capitalize truncate">{villa.name}</span>
                    <span className="text-[11px] font-medium text-neutral-500 truncate">{villa.location}</span>
                  </span>
                  <span className="ml-auto flex items-center gap-2 shrink-0">
                    <span className="text-xs font-extrabold text-black">{villa.price}</span>
                    {isSelected && (
                      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-black">
                        <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const inputClass =
  'h-12 w-full rounded-2xl border border-black/15 bg-[#FBFAF8] px-4 text-sm font-bold text-black placeholder:font-medium placeholder:text-neutral-400 focus:border-black focus:bg-white outline-none transition-colors';

function BookingBlock() {
  const [today, setToday] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    villa: villas[0].name,
    checkIn: '',
    checkOut: '',
    guests: 2,
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  // Computed on the client so the prerendered HTML doesn't bake in a build date
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  const set = (key) => (e) => {
    setSubmitted(false);
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const selectedVilla = villas.find((v) => v.name === form.villa) ?? villas[0];
  const nightly = priceToNumber(selectedVilla.price);

  const nights =
    form.checkIn && form.checkOut
      ? Math.max(0, Math.round((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000))
      : 0;

  const subtotal = nights * nightly;
  const cleaningFee = nights > 0 ? 75 : 0;
  const total = subtotal + cleaningFee;

  const datesValid = nights > 0;
  const canPay = datesValid && form.name.trim() && form.email.trim();

  const whatsappBooking = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
    `Hi! I'd like to book ${selectedVilla.name}` +
      (datesValid ? ` from ${form.checkIn} to ${form.checkOut} for ${form.guests} guests.` : '.')
  )}`;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!canPay) return;
    setSubmitted(true);
  };

  return (
    <div className="booking w-full max-w-[1400px] mx-auto mt-24 md:mt-36">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
      >
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-black font-epilogue">
          book your{' '}
          <span className="relative inline-block">
            <em className="font-serif italic font-normal text-black">stay:</em>
            <div className="absolute -bottom-3 left-0 w-full text-black pointer-events-none">
              <svg viewBox="0 0 178 12" fill="none" className="w-full h-full">
                <path d="M1 9.5C59.3 4.2 118.2 2.2 177 1.8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M34 11C72.1 8.8 110.4 7.8 148.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </span>
        </h2>
        <p className="text-sm sm:text-base font-medium text-neutral-600 mt-8">
          pick your dates, or just message us — we answer fast.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-6 lg:gap-8 items-stretch">

        {/* Contact Options — stretches to the same height as the form beside it */}
        <div className="flex flex-col gap-3 h-full">
          <ContactTile
            href={`https://wa.me/${CONTACT.whatsapp}`}
            external
            label="whatsapp"
            value={`${CONTACT.phone}\nfastest way to reach us`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.16c-.24.68-1.4 1.3-1.95 1.35-.5.05-.98.24-3.3-.69-2.78-1.1-4.55-3.93-4.69-4.11-.14-.19-1.12-1.49-1.12-2.84s.71-2.02.96-2.29c.25-.28.55-.35.73-.35h.53c.17 0 .4-.6.62.48.24.57.8 1.98.87 2.13.7.14.12.31.02.5-.9.19-.14.31-.28.47l-.42.49c-.14.14-.28.29-.12.57.16.28.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.44.12.6-.07.17-.19.7-.81.88-1.09.19-.28.37-.24.62-.14.25.09 1.61.76 1.89.9.28.14.46.21.53.33.07.11.07.66-.17 1.34z" />
            </svg>
          </ContactTile>

          <ContactTile
            href={`mailto:${CONTACT.email}`}
            label="email"
            value={`${CONTACT.email}\nreply within a few hours`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
              <path d="M4 8l7.2 5a1.5 1.5 0 0 0 1.6 0L20 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </ContactTile>

          <ContactTile
            href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
            label="phone"
            value={`${CONTACT.phone}\ndaily 09:00 – 20:00 CET`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <path d="M5 4h3l1.6 4-2 1.4a12 12 0 0 0 5.6 5.6l1.4-2 4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.2 2 2 0 0 1 5 4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </ContactTile>

          <ContactTile
            href={CONTACT.maps}
            external
            label="address"
            value={`${CONTACT.address[0]}\n${CONTACT.address[1]}`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </ContactTile>

  
        </div>

        {/* Booking Form */}
        <form
          onSubmit={onSubmit}
          className="booking__form bg-white rounded-[28px] sm:rounded-[32px] border border-black/10 shadow-xl p-4 sm:p-8 flex flex-col gap-4 sm:gap-5"
        >
          <Field label="villa">
            <VillaSelect
              value={form.villa}
              onChange={(name) => {
                setSubmitted(false);
                setForm((prev) => ({ ...prev, villa: name }));
              }}
            />
          </Field>

          {/* Dates */}
          <div className="rounded-3xl bg-[#F2EFE9] border border-black/10 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-extrabold capitalize tracking-tight text-neutral-500">
                your dates
              </span>
              <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                datesValid ? 'bg-black text-white' : 'bg-black/10 text-neutral-500'
              }`}>
                {datesValid ? `${nights} night${nights > 1 ? 's' : ''}` : 'select dates'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="check in" htmlFor="check-in">
                <input
                  id="check-in"
                  type="date"
                  value={form.checkIn}
                  min={today || undefined}
                  onChange={set('checkIn')}
                  className={inputClass}
                  required
                />
              </Field>
              <Field label="check out" htmlFor="check-out">
                <input
                  id="check-out"
                  type="date"
                  value={form.checkOut}
                  min={form.checkIn || today || undefined}
                  onChange={set('checkOut')}
                  className={inputClass}
                  required
                />
              </Field>
            </div>

            {form.checkIn && form.checkOut && !datesValid && (
              <p className="text-xs font-bold text-[#9E1B44] mt-3">
                check out has to be after check in.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="guests" htmlFor="guests">
              <input id="guests" type="number" min="1" max="12" value={form.guests} onChange={set('guests')} className={inputClass} />
            </Field>
            <Field label="phone" htmlFor="phone">
              <input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="+31 6 …" className={inputClass} />
            </Field>
            <Field label="full name" htmlFor="name">
              <input id="name" type="text" value={form.name} onChange={set('name')} placeholder="Sanne de Vries" className={inputClass} required />
            </Field>
            <Field label="email" htmlFor="email">
              <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="you@email.com" className={inputClass} required />
            </Field>
          </div>

          <Field label="anything we should know?" htmlFor="notes">
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={set('notes')}
              placeholder="late arrival, extra bed, dietary wishes…"
              className={`${inputClass} h-auto py-3 resize-none`}
            />
          </Field>

          {/* Price Summary */}
          <div className="rounded-3xl bg-[#F2EFE9] border border-black/10 p-4 sm:p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm font-medium text-neutral-700">
              <span>
                {selectedVilla.price} × {nights || 0} night{nights === 1 ? '' : 's'}
              </span>
              <span className="font-bold text-black">€{subtotal}</span>
            </div>
            <div className="flex items-center justify-between text-sm font-medium text-neutral-700">
              <span>cleaning fee</span>
              <span className="font-bold text-black">€{cleaningFee}</span>
            </div>
            <div className="flex items-center justify-between border-t border-black/15 pt-3 mt-1">
              <span className="text-base font-black tracking-tight text-black">total</span>
              <span className="text-2xl font-black tracking-tight text-black">€{total}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <button
              type="submit"
              disabled={!canPay}
              className="flex-1 px-6 py-4 sm:py-[1.15rem] min-h-[3.25rem] sm:min-h-[3.8rem] rounded-2xl bg-black border-2 border-black text-white flex items-center justify-center gap-2 font-extrabold text-[13px] sm:text-sm tracking-tight leading-none whitespace-nowrap hover:bg-neutral-800 hover:border-neutral-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              data-custom-cursor="click"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0">
                <rect x="2.5" y="5" width="19" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
                <path d="M2.5 10h19" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              pay {total > 0 ? `€${total}` : ''} &amp; confirm
            </button>

            <a
              href={whatsappBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-6 py-4 sm:py-[1.15rem] min-h-[3.25rem] sm:min-h-[3.8rem] rounded-2xl border-2 border-black text-black flex items-center justify-center font-extrabold text-[13px] sm:text-sm tracking-tight leading-none whitespace-nowrap hover:bg-black hover:text-white transition-colors"
              data-custom-cursor="click"
            >
              book on whatsapp
            </a>
          </div>

          {submitted && (
            <p className="text-sm font-bold text-[#2D7864] bg-[#2D7864]/10 rounded-2xl px-4 py-3">
              Thanks {form.name.split(' ')[0]} — request noted for {selectedVilla.name},{' '}
              {form.checkIn} → {form.checkOut}. Payment isn&apos;t connected yet, so we&apos;ll confirm by email.
            </p>
          )}

          <p className="text-[11px] font-medium text-neutral-500 text-center">
            no charge until we confirm availability · free cancellation up to 48h
          </p>
        </form>
      </div>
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
            every villa comes{' '}
            <span className="relative inline-block">
              <em className="font-serif italic font-normal text-black">with:</em>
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
            <div className="hidden absolute -top-7 -right-2 w-20 pointer-events-none z-30">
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
            <div className="hidden absolute -top-7 -right-2 w-20 pointer-events-none z-30">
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
            <div className="hidden absolute -top-7 left-1/2 -translate-x-1/2 w-20 pointer-events-none z-30">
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
            <div className="hidden absolute -top-7 -right-2 w-20 pointer-events-none z-30">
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
              <div className="hidden absolute -top-7 left-1/2 -translate-x-1/2 w-20 pointer-events-none z-30">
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

              const marginClass = idx === 0 ? '' : '-ml-6';

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`services-card__wrap relative flex-shrink-0 w-[210px] xl:w-[250px] ${marginClass} transition-all duration-500 ease-out cursor-pointer`}
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
                    zIndex: zIndex
                  }}
                >
                  <div className={`services-card ${card.bg} rounded-[32px] p-5 xl:p-7 h-full min-h-[440px] md:min-h-[480px] ${
                    isHovered ? 'shadow-[0_30px_70px_rgba(0,0,0,0.4)] ring-2 ring-black/20' : 'shadow-2xl'
                  } flex flex-col justify-between relative border border-black/10 transition-shadow duration-500`}>
                    
                    {/* Sticker SVG */}
                    <div className={`hidden absolute z-30 pointer-events-none transition-transform duration-500 ${card.stickerClass} ${
                      isHovered ? 'scale-125 rotate-6' : ''
                    }`}>
                      {card.stickerSvg}
                    </div>

                    <div>
                      <h3 className="text-xl xl:text-2xl font-extrabold tracking-tight mb-4 capitalize font-epilogue border-b border-current/20 pb-4">
                        {card.title}
                      </h3>

                      <ul className="space-y-3 mt-4">
                        {card.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-start gap-2 font-bold text-[13px] xl:text-sm leading-snug">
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

        {/* Contact Options & Booking Form */}
        <BookingBlock />

      </div>
    </section>
  );
}