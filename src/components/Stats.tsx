import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';

const AnimatedNumber = ({ value, label }: { value: string, label: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);
  
  // Extract number and suffix from string like "500+" or "4.9"
  const numMatch = value.match(/[\d.]+/);
  const targetNumber = numMatch ? parseFloat(numMatch[0]) : 0;
  const suffix = value.replace(/[\d.]+/g, '');
  const isDecimal = value.includes('.');

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const duration = 2000;
      
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // easeOutQuart
        const ease = 1 - Math.pow(1 - progress, 4);
        setCount(targetNumber * ease);
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(targetNumber);
        }
      };
      
      window.requestAnimationFrame(step);
    }
  }, [isInView, targetNumber]);

  return (
    <div ref={ref} className="text-center flex flex-col items-center gap-2">
      <span className="font-display font-medium text-4xl md:text-5xl lg:text-6xl text-[var(--color-accent)]">
        {isDecimal ? count.toFixed(1) : Math.floor(count)}{suffix}
      </span>
      <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
        {label}
      </span>
    </div>
  );
};

export default function Stats() {
  const stats = [
    { value: "500+", label: "Cars Delivered" },
    { value: "12", label: "Cities Covered" },
    { value: "4.9★", label: "Average Rating" },
    { value: "3,000+", label: "Happy Clients" },
  ];

  return (
    <section className="py-20 border-b border-[var(--color-border)] bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
        {stats.map((s, i) => (
          <AnimatedNumber key={i} value={s.value} label={s.label} />
        ))}
      </div>
    </section>
  );
}
