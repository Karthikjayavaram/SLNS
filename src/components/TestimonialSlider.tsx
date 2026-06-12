'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Anjali & Rohan Mehta',
    event: 'Grand Wedding Ceremony',
    quote: 'SLNS turned our wedding stage into an absolute fairy tale! The combination of fresh flowers, crystals, and lighting was breathtaking. Our guests could not stop talking about how luxurious it looked. Professional and stress-free planning!',
    rating: 5,
  },
  {
    name: 'Priyanka Sen',
    event: '1st Birthday Celebration',
    quote: 'For my son’s first birthday, we ordered a jungle-themed canopy setup. SLNS did a phenomenal job! The balloon architecture was highly detailed, and the colors matched perfectly. They completed the work on time without any supervision.',
    rating: 5,
  },
  {
    name: 'Deepak Sharma',
    event: 'Engagement Ceremony',
    quote: 'The floral ring-exchange backdrop was elegant, minimalist yet rich in texture. They set up the entire mandap exactly as shown in the catalog design. The price was highly reasonable for such premium quality work.',
    rating: 5,
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative max-w-4xl mx-auto px-6 py-12 bg-[#F9F5EB] border border-gold-200/40 rounded-3xl luxury-shadow">
      {/* Decorative Quote Icon */}
      <span className="absolute -top-6 left-10 font-serif text-8xl text-gold-200 pointer-events-none select-none">
        “
      </span>

      <div className="min-h-[180px] flex flex-col justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Rating Stars */}
            <div className="flex justify-center gap-1">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold-500 fill-gold-500" />
              ))}
            </div>

            {/* Testimonial Quote */}
            <p className="font-serif text-lg sm:text-xl md:text-2xl text-foreground/90 italic leading-relaxed max-w-3xl mx-auto">
              "{testimonials[current].quote}"
            </p>

            {/* Customer Details */}
            <div className="space-y-1">
              <h4 className="font-sans text-sm sm:text-base font-bold text-gold-600 uppercase tracking-widest">
                {testimonials[current].name}
              </h4>
              <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest">
                {testimonials[current].event}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:px-4 pointer-events-none">
        <button
          onClick={prevSlide}
          className="pointer-events-auto w-10 h-10 rounded-full bg-white border border-gold-100 flex items-center justify-center text-gold-600 shadow-md hover:bg-gold-50 active:scale-90 transition-all"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="pointer-events-auto w-10 h-10 rounded-full bg-white border border-gold-100 flex items-center justify-center text-gold-600 shadow-md hover:bg-gold-50 active:scale-90 transition-all"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
