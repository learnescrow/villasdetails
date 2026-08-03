'use client';

export default function TeamSection() {
  const team = [
    {
      name: "Jorn Agterberg",
      role: "Managing Director & Founder",
      bio: "Leading creative strategy & agency growth",
      color: "border-brand-blue/30"
    },
    {
      name: "Douwe de Noijer",
      role: "Creative Director",
      bio: "Crafting iconic campaigns for the new generation",
      color: "border-brand-lime/30"
    },
    {
      name: "Sophie van Dijk",
      role: "Head of Social & TikTok",
      bio: "Mastering viral content & trend curation",
      color: "border-brand-pink/30"
    },
    {
      name: "Lars Meijer",
      role: "Lead Producer",
      bio: "Executing 360° campaigns from concept to screen",
      color: "border-neutral-800"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-brand-dark border-b border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-pink mb-2 block">
            People & Culture
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
            Meet the Team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-3xl bg-neutral-900/60 border ${member.color} hover:border-white transition-all duration-300 group`}
            >
              <div className="w-16 h-16 rounded-2xl bg-neutral-800 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                👤
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-brand-lime transition-colors">
                {member.name}
              </h3>
              <p className="text-xs font-mono text-neutral-400 mb-3">
                {member.role}
              </p>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
