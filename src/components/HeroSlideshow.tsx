'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Image as ImageIcon } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1600',
    title: 'We Design Your Beautiful Moments',
    tagline: 'Luxury Wedding Stages & Floral Mandaps crafted with royal grandeur and modern sophistication.',
  },
  {
    image: 'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&q=80&w=1600',
    title: 'Celebrate in Magical Backdrops',
    tagline: 'Stunning stage setups and theme decorations tailored specifically for your family milestones.',
  },
  {
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1600',
    title: 'Sophisticated Floral Artistry',
    tagline: 'Meticulously planned pathways, entrance arches, and canopy setups that leave guests in awe.',
  },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[85vh] sm:h-[90vh] w-full overflow-hidden bg-black">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.65, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[current].image})` }}
        />
      </AnimatePresence>

      {/* Elegant Dark Gold overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/45" />

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-1.5 px-4.5 py-1.5 rounded-full bg-gold-600/15 border border-gold-400/40 text-gold-300 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">
              SLNS Events & Decors
            </span>
          </motion.div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-wide text-white leading-tight">
            {slides[current].title}
          </h1>

          {/* Tagline description */}
          <p className="max-w-2xl mx-auto font-sans text-sm sm:text-lg text-white/85 font-light leading-relaxed tracking-wide">
            {slides[current].tagline}
          </p>

          {/* Buttons */}
          <div className="pt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/booking"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-full hover:from-gold-700 hover:to-gold-500 hover:scale-[1.03] transition-all duration-300 shadow-lg shadow-gold-600/20"
            >
              <Calendar className="w-4 h-4" />
              Book Decoration
            </Link>
            <Link
              href="/gallery"
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-white/50 text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/20 hover:border-white hover:scale-[1.03] transition-all duration-300"
            >
              <ImageIcon className="w-4 h-4" />
              View Gallery
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3.5 h-1.5 rounded-full transition-all duration-300 ${
              current === index ? 'bg-gold-500 w-8' : 'bg-white/40'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
