'use client';

import { useState } from 'react';

export default function WorkCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const projects = [
    {
      title: "Super in de markt",
      client: "Jumbo",
      category: "Campaign & Social",
      image: "/images/69f9ba37d4df03db9479a4e7_TRUUSxJUMBO_Gullie_%20groot.avif",
      bgColor: "bg-orange-500",
      textColor: "text-black",
    },
    {
      title: "Feestje bouwe? App Douwe",
      client: "Douwe Egberts",
      category: "Influencer & Activation",
      image: "/images/68a46f25779a71fac3a11903_SnapInsta.jpg",
      bgColor: "bg-red-800",
      textColor: "text-white",
    },
    {
      title: "Skibidi school",
      client: "Hema",
      category: "TikTok & Gen-Z Strategy",
      image: "/images/6880a344675f3a6144ed04df_01_HEMA_Back2School.avif",
      bgColor: "bg-pink-400",
      textColor: "text-black",
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-brand-dark overflow-hidden border-b border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue mb-2 block">
              Case Studies
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
              Selected Work
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <button
              onClick={() => setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))}
              className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center text-white hover:bg-neutral-800 transition-colors"
              data-custom-cursor="click"
            >
              ←
            </button>
            <button
              onClick={() => setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))}
              className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center text-white hover:bg-neutral-800 transition-colors"
              data-custom-cursor="click"
            >
              →
            </button>
          </div>
        </div>

        {/* Projects Carousel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className={`group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all duration-500 cursor-pointer ${
                idx === activeIndex ? 'ring-2 ring-brand-blue/80' : 'opacity-90'
              }`}
              data-custom-cursor="drag"
            >
              <div className="aspect-[16/10] overflow-hidden bg-neutral-950">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3.5 py-1 rounded-full text-xs font-bold ${proj.bgColor} ${proj.textColor}`}>
                    {proj.client}
                  </span>
                  <span className="text-xs text-neutral-500 font-mono">
                    {proj.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-brand-blue transition-colors">
                  {proj.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
