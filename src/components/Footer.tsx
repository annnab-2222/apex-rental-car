import { MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black py-12 md:py-16 px-6 lg:px-8 border-t border-[var(--color-border)] relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex-1">
          <span className="font-display font-bold text-2xl tracking-widest text-white uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            Apex Drive
          </span>
          <p className="text-xs text-[var(--color-text-muted)] tracking-wider mt-4">
            @2026 APEX DRIVE. All Rights Reserved.
          </p>
        </div>

        <nav className="flex-1 flex justify-center gap-6 md:gap-12 text-sm uppercase tracking-widest text-[var(--color-text-muted)]">
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
        </nav>

        <div className="flex-1 flex justify-end">
          <a 
            href="https://wa.me/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 rounded-full hover:bg-[#25D366] hover:text-black transition-all group overflow-hidden relative"
          >
            <span className="absolute inset-0 bg-[#25D366] opacity-0 group-hover:opacity-10 transition-opacity animate-pulse" />
            <MessageCircle size={18} />
            <span className="uppercase text-xs tracking-widest font-bold">WhatsApp Concierge</span>
          </a>
        </div>
      </div>
      
      {/* Floating WhatsApp Button (Mobile mainly, but sticky) */}
      <a 
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform z-50 animate-bounce"
        style={{ animationDuration: '3s' }}
      >
        <MessageCircle size={28} />
      </a>
    </footer>
  );
}
