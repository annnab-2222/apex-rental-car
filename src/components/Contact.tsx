import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[0.2em] text-[var(--color-text-primary)] uppercase mb-4">
          Contact Us
        </h2>
        <p className="text-[var(--color-text-muted)] uppercase tracking-widest text-sm">
          Our concierge is available 24/7.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-panel p-8 text-center flex flex-col items-center hover:border-[var(--color-accent)] transition-colors">
          <Phone className="text-[var(--color-accent)] w-10 h-10 mb-6" />
          <h3 className="font-display text-xl uppercase tracking-wider mb-2">Phone</h3>
          <p className="text-[var(--color-text-muted)] hover:text-white transition-colors cursor-pointer">+1-800-APEX-DRV</p>
        </div>
        <div className="glass-panel p-8 text-center flex flex-col items-center hover:border-[var(--color-accent)] transition-colors">
          <Mail className="text-[var(--color-accent)] w-10 h-10 mb-6" />
          <h3 className="font-display text-xl uppercase tracking-wider mb-2">Email</h3>
          <p className="text-[var(--color-text-muted)] hover:text-white transition-colors cursor-pointer">reservations@apexdrive.com</p>
        </div>
        <div className="glass-panel p-8 text-center flex flex-col items-center hover:border-[var(--color-accent)] transition-colors">
          <MapPin className="text-[var(--color-accent)] w-10 h-10 mb-6" />
          <h3 className="font-display text-xl uppercase tracking-wider mb-2">Location</h3>
          <p className="text-[var(--color-text-muted)]">100 Luxury Way, Los Angeles, CA</p>
        </div>
      </div>
    </section>
  );
}
