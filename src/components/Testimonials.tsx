import { TESTIMONIALS } from '../data';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="py-24 overflow-hidden bg-transparent">
      <div className="mb-16 text-center relative z-10">
        <h2 className="font-display font-medium text-2xl md:text-3xl tracking-[0.2em] text-[var(--color-text-primary)] uppercase">
          What Our Drivers Say
        </h2>
      </div>

      <div className="relative w-full flex overflow-hidden">
        {/* Left and Right Fade overlays for seamless marquee */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

        <motion.div 
          className="flex gap-6 pr-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ width: 'max-content' }}
        >
          {/* Double the array for infinite scroll illusion */}
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
            <div 
              key={idx} 
              className="w-[350px] md:w-[450px] glass-panel p-8 shrink-0 hover:border-[var(--color-accent)] transition-colors duration-500 cursor-default"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                ))}
              </div>
              <p className="text-[var(--color-text-primary)] font-light leading-relaxed mb-8 italic">
                "{t.quote}"
              </p>
              <div className="mt-auto border-t border-[var(--color-border)] pt-4 flex flex-col gap-1">
                <span className="font-display tracking-wider text-sm uppercase">{t.name} <span className="text-[var(--color-text-muted)] capitalize">— {t.city}</span></span>
                <span className="text-xs text-[var(--color-text-muted)]">Rented: {t.car}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
