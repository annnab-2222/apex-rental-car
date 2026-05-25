import { Shield, Clock, MapPin, CalendarDays } from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: "White-Glove Delivery",
    desc: "We deliver the vehicle directly to your hotel, airport terminal, or residence."
  },
  {
    icon: Clock,
    title: "24/7 Concierge",
    desc: "Dedicated support at any hour. Your luxury experience doesn't sleep."
  },
  {
    icon: Shield,
    title: "Zero Stress Coverage",
    desc: "Comprehensive premium insurance included standard on all reservations."
  },
  {
    icon: CalendarDays,
    title: "Flexible Booking",
    desc: "Plans change. Cancel or modify your reservation up to 48 hours completely free."
  }
];

export default function Features() {
  return (
    <section id="about" className="relative py-32 bg-transparent overflow-hidden">
      {/* Carbon fiber diagonal lines background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, #222 10px, #222 11px)`
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-[0.2em] text-[var(--color-text-primary)] uppercase mb-4">
            The Apex Standard
          </h2>
          <p className="text-[var(--color-text-muted)] uppercase tracking-widest text-sm md:text-base mb-8">
            We don't just rent cars. We curate experiences.
          </p>
          <div className="w-24 h-[2px] bg-[var(--color-accent)] mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feat, i) => (
            <div 
              key={i} 
              className="group glass-panel p-8 md:p-10 transition-all duration-300 hover:shadow-[0_10px_40px_rgba(200,169,110,0.05)] hover:-translate-y-2 border-l-4 border-l-transparent hover:border-l-[var(--color-accent)]"
            >
              <feat.icon className="w-12 h-12 text-[var(--color-accent)] mb-6 stroke-[1.5] group-hover:scale-110 transition-transform duration-500" />
              <h3 className="font-display text-xl tracking-wider uppercase mb-3">{feat.title}</h3>
              <p className="text-[var(--color-text-muted)] leading-relaxed font-light">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
