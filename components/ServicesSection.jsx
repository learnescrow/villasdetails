'use client';

export default function ServicesSection() {
  const services = [
    {
      num: "01",
      title: "Creative Strategy",
      desc: "Translating brand goals into bold, culturally resonant campaign concepts that capture attention.",
      tags: ["Brand Positioning", "Concepting", "Gen-Z Insights"]
    },
    {
      num: "02",
      title: "TikTok & Social Content",
      desc: "In-house production team crafting high-velocity vertical videos designed to go viral natively.",
      tags: ["Short-form Video", "UGC", "Trend Jacking"]
    },
    {
      num: "03",
      title: "TVC & Large-Scale Commercials",
      desc: "High-end broadcast quality commercials produced for television, cinema, and digital streaming.",
      tags: ["Commercial Production", "VFX", "Sound Design"]
    },
    {
      num: "04",
      title: "Influencer & Creator Collabs",
      desc: "End-to-end influencer marketing strategy, contract negotiations, and campaign execution.",
      tags: ["Creator Strategy", "Campaign Management", "PR"]
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-brand-dark border-b border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-lime mb-2 block">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
            Our Services
          </h2>
        </div>

        <div className="divide-y divide-neutral-900">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:px-4 transition-all duration-300 rounded-2xl hover:bg-neutral-900/40"
            >
              <div className="flex items-start gap-6 max-w-2xl">
                <span className="text-sm font-mono text-neutral-500 font-bold pt-1">
                  {srv.num}
                </span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-brand-blue transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {srv.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
