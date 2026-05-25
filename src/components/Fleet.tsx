import { CARS } from '../data';
import { Car } from '../types';
import { Link } from 'react-router-dom';

function TiltCard({ car }: { car: Car }) {
  return (
    <div className="relative w-full h-full group bg-[#0f0f0f] rounded-xl overflow-hidden flex flex-col border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors duration-300 shadow-xl">
      <div className="relative w-full h-[260px] overflow-hidden bg-black flex-shrink-0">
        <img 
          src={car.image} 
          alt={car.name} 
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${!car.available ? 'opacity-50 grayscale' : ''}`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800';
          }}
        />
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-sm border border-[var(--color-border)] z-20">
          <span className="text-xs font-display tracking-widest text-[var(--color-text-muted)] uppercase">
            {car.class}
          </span>
        </div>
        
        {!car.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10 pointer-events-none">
             <div className="bg-red-500/20 backdrop-blur-sm border border-red-500/50 text-red-100 px-4 py-2 uppercase tracking-widest text-xs font-bold rounded shadow-lg shadow-red-500/10">
                Already Reserved
             </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent z-0 pointer-events-none" />
      </div>

      <div className="p-6 flex flex-col flex-1 relative z-20">
        <h3 className="text-xl md:text-2xl font-display font-semibold text-[var(--color-text-primary)] mb-1">{car.name}</h3>
        <p className="text-sm text-[var(--color-text-muted)] mb-6">{car.description}</p>
        
        <div className="flex items-center justify-between text-sm text-[var(--color-text-muted)] mb-6 border-b border-[var(--color-border)] pb-4 mt-auto">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] uppercase tracking-wider text-gray-500">0-100</span>
            <span className="text-[var(--color-text-primary)] font-mono">{car[0]}</span>
          </div>
          <div className="w-px h-8 bg-[var(--color-border)]" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] uppercase tracking-wider text-gray-500">Power</span>
            <span className="text-[var(--color-text-primary)] font-mono">{car.horsepower}</span>
          </div>
          <div className="w-px h-8 bg-[var(--color-border)]" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] uppercase tracking-wider text-gray-500">Seats</span>
            <span className="text-[var(--color-text-primary)] font-mono">{car.seats}</span>
          </div>
        </div>
        
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">From</p>
            <p className="text-2xl font-mono text-[var(--color-accent)]">${car.pricePerDay}<span className="text-sm text-gray-500">/day</span></p>
          </div>
          
          {car.available ? (
              <Link to={`/booking?carId=${car.id}`} className="text-xs uppercase tracking-widest border border-[var(--color-accent)] px-4 py-3 text-black font-bold bg-[var(--color-accent)] hover:bg-white transition-all text-center inline-block">
                Book Now
              </Link>
          ) : (
              <div className="text-[10px] uppercase tracking-widest text-red-200 border border-red-500/20 bg-red-500/10 px-3 py-1.5 rounded-sm">
                  Reserved Until {car.reservedUntil}
              </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Fleet() {
  return (
    <section id="cars" className="py-32 px-6 lg:px-8 max-w-7xl mx-auto relative z-10 transition-opacity duration-500 opacity-100">
      <div className="mb-16 md:mb-24">
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-[0.2em] text-[var(--color-text-primary)] uppercase mb-4">
          Premium Cars
        </h2>
        <p className="text-[var(--color-text-muted)] uppercase tracking-widest text-sm md:text-base">
          Hand-selected performance machines. Zero compromise.
        </p>
        <div className="h-px w-full max-w-md bg-gradient-to-r from-[var(--color-accent)] to-transparent mt-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8">
        {CARS.map((car) => (
          <TiltCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}
