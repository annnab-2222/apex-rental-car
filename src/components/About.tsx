import { Target, Users, Shield, Trophy } from 'lucide-react';

export default function About() {
  const experiences = [
    { title: "Elite Fleet", desc: "Meticulously maintained, top-tier sports cars.", icon: Trophy },
    { title: "White-Glove Service", desc: "Personalized delivery and seamless booking processes.", icon: Users },
    { title: "Track-Ready Maintenance", desc: "Vehicles kept in peak mechanical condition.", icon: Shield },
    { title: "Transparent Pricing", desc: "No hidden fees, just pure performance.", icon: Target },
  ];

  return (
    <section id="about" className="py-32 px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-widest text-[var(--color-text-primary)] uppercase mb-6">
          About <span className="text-[var(--color-accent)]">Apex Drive</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20 items-center">
        <div className="space-y-8">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-widest text-[var(--color-text-primary)] mb-4 uppercase">
              Our Mission
            </h3>
            <p className="text-[var(--color-text-muted)] leading-relaxed font-light text-lg">
              To redefine the rental experience by delivering elite performance vehicles and unparalleled, bespoke customer service.
            </p>
          </div>
          
          <div>
            <h3 className="font-display text-2xl font-bold tracking-widest text-[var(--color-text-primary)] mb-4 uppercase">
              Who We Are
            </h3>
            <p className="text-[var(--color-text-muted)] leading-relaxed font-light text-lg mb-4">
              Apex Drive is a premium sports and exotic car rental company. We cater to driving enthusiasts, thrill-seekers, and corporate clients. We bridge the gap between high-performance engineering and absolute luxury.
            </p>
            <p className="text-[var(--color-text-muted)] leading-relaxed font-light text-lg">
              Every vehicle in our fleet represents the pinnacle of automotive design and exhilarating speed.
            </p>
          </div>
        </div>

        <div className="bg-[#111111] p-8 md:p-12 border border-[var(--color-border)] relative overflow-hidden group rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="font-display text-2xl font-bold tracking-widest text-[var(--color-text-primary)] mb-6 uppercase relative z-10">
            Why Choose Us?
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed font-light text-lg italic md:text-xl relative z-10">
            "We do not just rent cars. We deliver unforgettable driving memories. Whether you need an exotic car for a special event, a powerful ride for a weekend getaway, or an impressive vehicle for a business trip, Apex Drive ensures you command the road."
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-display text-center text-3xl font-bold tracking-widest text-[var(--color-text-primary)] mb-12 uppercase">
          The Apex Experience
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <div key={idx} className="bg-[#0f0f0f] border border-[var(--color-border)] p-6 rounded-xl text-center group hover:border-[var(--color-accent)] transition-all">
                <div className="w-12 h-12 mx-auto mb-4 bg-black/50 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-[var(--color-accent)]/10 transition-colors">
                  <Icon className="w-6 h-6 text-[var(--color-accent)]" />
                </div>
                <h4 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">{exp.title}</h4>
                <p className="text-[var(--color-text-muted)] text-sm">{exp.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
