'use client';

export default function FutureSection() {
  const cards = [
    {
      title: "Douwe Egberts",
      tag: "Campaign",
      image: "/images/686b8e614494dac669a4099c_c310914b5a1a573b4c7499e9531f8d52_DE.avif",
      theme: "bg-red-800 text-white"
    },
    {
      title: "Bol.com - Japie",
      tag: "Social & Meme Strategy",
      image: "/images/686b8e607142a7a25157d9dd_1875b9852ca289170917f9060c95b6a4_BolpuntJapie.avif",
      theme: "bg-blue-600 text-white"
    },
    {
      title: "Ronaldo Massage",
      tag: "Viral Activation",
      image: "/images/686b8e60ba19eb1109d3daa5_b1280272f47b3cd3ea25b91391935efa_RonaldoMassage.avif",
      theme: "bg-amber-500 text-black"
    },
    {
      title: "Esprix Award Winner",
      tag: "Recognition",
      image: "/images/686b8e607d351d1335f06e04_f1aafb2150d81c3990c906d901d2e7e4_Esprix.avif",
      theme: "bg-purple-600 text-white"
    }
  ];

  return (
    <section className="future relative py-24 md:py-36 px-6 md:px-12 bg-brand-dark border-b border-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-4xl mb-20">
          <div className="inline-block px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-brand-lime text-xs font-mono font-bold tracking-wider uppercase mb-6">
            The Future of Advertising
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight mb-8">
            An agency built for the future.{' '}
            <em className="font-serif italic font-normal text-brand-lime">from TV to TikTok.</em>
          </h2>
          <p className="text-lg md:text-2xl text-neutral-400 leading-relaxed font-light">
            To reach the new generation you need to know where they are. We are a true 360° agency, working the whole spectrum from TikTok content to TVC and from influencer collabs to out of home spectaculars.
          </p>
        </div>

        {/* 4 Cards Showcase Grid with Local Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all duration-500 cursor-pointer shadow-xl"
              data-custom-cursor="click"
            >
              <div className="aspect-[4/5] overflow-hidden bg-neutral-950 relative">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${card.theme}`}>
                  {card.tag}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-brand-blue transition-colors">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
