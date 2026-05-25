import { ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/images/hero_bmw_backdrop_1779728626697.png';

export default function Hero() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  
  // Create a cinematic zoom-in effect as the user scrolls down
  const yPos = useTransform(scrollY, [0, 1000], [0, 300]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.2]);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#080808]">
      
      {/* Parallax BMW Image Background */}
      <motion.div 
        className="absolute inset-0 z-0 w-full h-full"
        style={{ y: yPos, scale }}
      >
        <div className="absolute inset-0 bg-black/10 z-10" />
        <img 
          src={heroBg} 
          alt="BMW Luxury Car"
          className="w-full h-full object-cover object-center filter brightness-100 contrast-125"
        />
        {/* Adds a slight glow/gradient behind the text to ensure it remains legible against the car */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/60 via-transparent to-[#080808]/60 z-20 pointer-events-none" />
      </motion.div>

      {/* Floating Particles Mock */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[var(--color-accent)] animate-pulse"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: Math.random() * 0.4 + 0.1,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      <div className={`relative z-20 flex flex-col items-center text-center px-4 max-w-5xl mx-auto mt-20 transition-opacity duration-1000 ${show ? 'opacity-100' : 'opacity-0'}`}>
        <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-[0.1em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-2xl mb-4">
          Drive Luxury Beyond Limits
        </h1>
        
        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 font-light tracking-widest mb-12 max-w-3xl">
          Reserve premium sports and luxury cars instantly.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6">
          <Link 
            to="/booking"
            className="group relative inline-flex items-center justify-center px-8 py-4 bg-[var(--color-accent)] text-black tracking-[0.2em] uppercase font-bold text-sm md:text-base overflow-hidden hover:bg-white transition-colors"
          >
            <span className="relative z-10">Book Now</span>
          </Link>
          <Link 
            to="/cars"
            className="group relative inline-flex items-center justify-center px-8 py-4 border border-[var(--color-accent)] text-[var(--color-accent)] tracking-[0.2em] uppercase font-bold text-sm md:text-base overflow-hidden bg-black/50 backdrop-blur-md hover:bg-[var(--color-accent)] hover:text-black transition-colors"
          >
            <span className="relative z-10">Explore Cars</span>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[var(--color-text-muted)] animate-bounce pointer-events-none">
        <ArrowDown size={24} />
      </div>
    </section>
  );
}
