import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (to.startsWith("/#")) {
      const id = to.substring(2);
      if (location.pathname === "/") {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (to === "/cars" || to === "/" || to === "/reserved" || to === "/booking") {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const navItems = [
    { label: "Home", to: "/" }, 
    { label: "Cars", to: "/cars" }, 
    { label: "Booking", to: "/booking" }, 
    { label: "About", to: "/#about" }, 
    { label: "Contact", to: "/#contact" }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-[var(--color-border)] py-4" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" onClick={(e) => handleNavClick(e, "/")} className="flex-shrink-0 flex items-center gap-2 group">
          <span className="font-display font-bold text-2xl tracking-widest text-[var(--color-text-primary)] uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] group-hover:text-[var(--color-accent)] transition-colors">
            Apex Drive
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.label} 
              to={item.to}
              onClick={(e) => handleNavClick(e, item.to)}
              className={cn(
                "text-sm tracking-[0.2em] uppercase transition-all",
                location.pathname === item.to || (location.pathname === '/' && item.to === '/') 
                  ? "text-[#C8A96E] hover:glow" 
                  : "text-[var(--color-text-muted)] hover:text-[#C8A96E] hover:glow"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/reserved"
            onClick={(e) => handleNavClick(e, "/reserved")}
            className="px-6 py-2 border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-black transition-all font-medium text-sm tracking-widest uppercase relative overflow-hidden group"
          >
            <span className="relative z-10">Reserve</span>
            <div className="absolute inset-0 translate-y-[100%] bg-[var(--color-accent)] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </Link>
        </nav>

        <button 
          className="md:hidden text-[var(--color-text-primary)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#080808] border-b border-[var(--color-border)] overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-6">
              {navItems.map((item) => (
                <Link 
                  key={item.label}
                  to={item.to}
                  className={cn(
                    "text-lg tracking-[0.2em] uppercase transition-all",
                    location.pathname === item.to || (location.pathname === '/' && item.to === '/') 
                       ? "text-[var(--color-accent)]"
                       : "text-[var(--color-text-primary)]"
                  )}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleNavClick(e, item.to);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
