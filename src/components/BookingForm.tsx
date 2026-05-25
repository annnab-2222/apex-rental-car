import { useState } from 'react';
import { CARS } from '../data';
import { CheckCircle2, Lock, ShieldCheck, Map } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BookingForm({ selectedCar, onSelectCar }: { selectedCar?: string, onSelectCar?: (carId: string) => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      if (onSelectCar) onSelectCar(''); // Reset selected car
    }, 2000);
  };

  return (
    <section id="booking" className="py-32 px-6 lg:px-8 relative bg-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[0.2em] text-[var(--color-text-primary)] uppercase mb-4">
            Reserve Your Machine
          </h2>
          <p className="text-[var(--color-text-muted)] uppercase tracking-widest text-sm">
            Available now. Delivered to you.
          </p>
        </div>

        <div className="glass-panel p-6 md:p-12 relative overflow-hidden bg-black/40">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Car Model</label>
                    <select required value={selectedCar || ''} onChange={(e) => onSelectCar && onSelectCar(e.target.value)} className="w-full bg-[#111] border border-[var(--color-border)] px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors appearance-none">
                      <option value="">Select a Vehicle...</option>
                      {CARS.map(car => (
                        <option key={car.id} value={car.id}>{car.name} - ${car.pricePerDay}/day</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Pickup Location</label>
                    <select required className="w-full bg-[#111] border border-[var(--color-border)] px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors appearance-none">
                      <option value="">Select Location...</option>
                      <option value="airport">International Airport Arrivals</option>
                      <option value="hotel">Premium Hotel Delivery</option>
                      <option value="custom">Custom Address (Enter below)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Pickup Date</label>
                    <input type="date" required className="w-full bg-[#111] border border-[var(--color-border)] px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors color-scheme-dark" style={{ colorScheme: 'dark' }} />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Return Date</label>
                    <input type="date" required className="w-full bg-[#111] border border-[var(--color-border)] px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors" style={{ colorScheme: 'dark' }} />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Full Name</label>
                    <input type="text" required placeholder="James Bond" className="w-full bg-[#111] border border-[var(--color-border)] px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Email / Phone</label>
                    <input type="text" required placeholder="Contact details" className="w-full bg-[#111] border border-[var(--color-border)] px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    disabled={isSubmitting}
                    className="w-full relative overflow-hidden group bg-gradient-to-r from-[#9a7e48] to-[#C8A96E] text-black font-display font-bold tracking-[0.2em] uppercase py-5 disabled:opacity-70"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      ) : "Check Availability"}
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  </button>
                </div>

                <div className="flex flex-wrap justify-between items-center gap-4 pt-6 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)] uppercase tracking-wider">
                  <span className="flex items-center gap-2"><Lock size={14} className="text-[var(--color-accent)]"/> SSL Secure</span>
                  <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-[var(--color-accent)]"/> Instant Confirmation</span>
                  <span className="flex items-center gap-2"><Map size={14} className="text-[var(--color-accent)]"/> Free Cancellation</span>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-6"
              >
                <div className="w-20 h-20 bg-[var(--color-accent)]/10 rounded-full flex items-center justify-center mx-auto text-[var(--color-accent)]">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="font-display text-3xl text-white uppercase tracking-wider">Request Received</h3>
                <p className="text-[var(--color-text-muted)] max-w-sm mx-auto">
                  Our concierge team is reviewing availability and will contact you shortly to finalize your reservation.
                </p>
                <button onClick={() => setSuccess(false)} className="uppercase text-xs tracking-widest text-[var(--color-accent)] hover:text-white transition-colors mt-8 inline-block border-b border-[var(--color-accent)] pb-1">
                  Make another booking
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
