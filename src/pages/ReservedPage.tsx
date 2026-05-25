import Header from '../components/Header';
import Footer from '../components/Footer';
import { CARS } from '../data';
import { motion } from 'motion/react';
import { ShieldAlert, Calendar } from 'lucide-react';

export default function ReservedPage() {
  const reservedCars = CARS.filter(car => !car.available);

  return (
    <>
      <Header />
      <div className="bg-[#080808] min-h-screen pt-32 pb-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[var(--color-text-primary)] mb-6">
              Currently <span className="text-[var(--color-accent)]">Reserved</span>
            </h1>
            <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto text-lg">
              These exclusive vehicles are currently out on the road. Check back later to secure your booking when they return.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reservedCars.map((car, idx) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-[#111111] rounded-2xl overflow-hidden border border-[var(--color-border)] relative"
              >
                <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-500" />
                  <span className="text-xs font-bold tracking-widest text-red-500 uppercase">Reserved</span>
                </div>
                
                <div className="relative aspect-[4/3] overflow-hidden bg-black/50">
                  <img 
                    src={car.image} 
                    alt={car.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none" />
                </div>
                
                <div className="p-6 relative">
                  <p className="text-[var(--color-accent)] text-xs font-bold tracking-[0.2em] uppercase mb-2">
                    {car.class}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                    {car.name}
                  </h3>
                  
                  <div className="flex items-center gap-3 text-[var(--color-text-muted)] bg-black/30 p-4 rounded-xl border border-white/5">
                    <Calendar className="w-5 h-5 text-[var(--color-accent)]" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">Expected Return</p>
                      <p className="text-sm font-bold text-[var(--color-text-primary)]">{car.reservedUntil || 'TBD'}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {reservedCars.length === 0 && (
             <div className="text-center py-24 text-[var(--color-text-muted)]">
                <p className="text-xl">All our vehicles are currently available for booking.</p>
             </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
