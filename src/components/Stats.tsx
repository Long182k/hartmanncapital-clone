'use client';

import { useEffect, useRef, useState } from 'react';

interface StatItemProps {
  value: string;
  label: string;
  suffix?: string;
}

const StatItem = ({ value, label, suffix = '' }: StatItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const numValue = parseFloat(value.replace(/[^0-9.]/g, ''));
    const duration = 2000;
    const steps = 60;
    const increment = numValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= numValue) {
        setDisplayValue(numValue);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  const formatValue = () => {
    const numValue = parseFloat(value.replace(/[^0-9.]/g, ''));
    if (value.includes('$')) {
      return `$${Math.round(displayValue)}M`;
    }
    if (numValue < 10) {
      return displayValue.toFixed(1);
    }
    return Math.round(displayValue).toString();
  };

  return (
    <div ref={ref} className="text-center group">
      <div className="text-5xl md:text-7xl font-bold text-[#c8ff00] mb-2 transition-transform group-hover:scale-105">
        {isVisible ? formatValue() : '0'}
        {suffix}
      </div>
      <div className="text-gray-400 text-lg uppercase tracking-wider">{label}</div>
    </div>
  );
};

const Stats = () => {
  const stats = [
    { value: '$150', label: 'Assets Under Management', suffix: 'M+' },
    { value: '28', label: 'Portfolio Companies', suffix: '+' },
    { value: '3.2', label: 'Net TVPI', suffix: 'x' },
    { value: '80', label: 'Exits & Markups', suffix: '%' },
  ];

  return (
    <section className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black"></div>
      
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(to right, #c8ff00 1px, transparent 1px), linear-gradient(to bottom, #c8ff00 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      ></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Proven Track Record
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our disciplined approach and deep sector expertise have delivered consistent, 
            top-tier returns for our investors.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
