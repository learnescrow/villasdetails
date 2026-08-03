'use client';

export default function ClientsSection() {
  const clients = [
    "Jumbo",
    "Douwe Egberts",
    "HEMA",
    "Universal Music",
    "Samsung",
    "Red Bull",
    "Spotify",
    "Tele2",
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-brand-dark border-b border-neutral-900">
      <div className="max-w-7xl mx-auto text-center">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue mb-4 block">
          Trusted By The Best
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-16 tracking-tight">
          Brands we work with
        </h2>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {clients.map((client, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-neutral-900/40 border border-neutral-800 flex items-center justify-center hover:border-neutral-700 transition-colors group"
            >
              <span className="text-xl md:text-2xl font-black font-mono tracking-wider text-neutral-400 group-hover:text-white transition-colors">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
