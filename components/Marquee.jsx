'use client';

export default function Marquee() {
  const marqueeItems = [
    { title: "TikTok content", badge: "01" },
    { title: "TVC", badge: "02" },
    { title: "Influencer collabs", badge: "03" },
    { title: "Out of home spectaculars", badge: "04" },
    { title: "Brand activations", badge: "05" },
    { title: "Creative strategy", badge: "06" },
  ];

  return (
    <section className="horizontal-words bg-white text-black py-20 md:py-28 relative overflow-hidden border-y border-neutral-200">
      {/* Title */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none text-black">
          We wanna be where the people are
        </h2>
      </div>

      {/* Infinite Horizontal Ticker */}
      <div className="w-full overflow-hidden py-4">
        <div className="animate-infinite-marquee flex items-center whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 mx-8 group cursor-pointer" data-custom-cursor="click">
              <span className="text-xs font-mono font-bold bg-black text-white px-3 py-1 rounded-full">
                {item.badge}
              </span>
              <span className="text-3xl md:text-5xl font-black tracking-tight text-black group-hover:text-brand-orange transition-colors">
                {item.title}
              </span>
              <span className="text-2xl text-neutral-400 group-hover:text-black transition-colors">
                ➔
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
