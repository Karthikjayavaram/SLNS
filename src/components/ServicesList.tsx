'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

interface Service {
  _id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  startingPrice: number;
  features: string[];
}

interface ServicesListProps {
  initialServices: Service[];
}

const categories = ['All', 'Wedding', 'Stage', 'Birthday', 'Engagement', 'Balloon', 'Theme'];

export default function ServicesList({ initialServices }: ServicesListProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredServices = activeFilter === 'All'
    ? initialServices
    : initialServices.filter(service => service.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="space-y-12">
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {categories.map((category) => {
          const isActive = activeFilter === category;
          return (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2.5 rounded-full font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 border ${
                isActive
                  ? 'bg-gold-600 border-gold-600 text-white shadow-md shadow-gold-600/15'
                  : 'bg-background border-gold-100 text-foreground/75 hover:border-gold-300 hover:text-gold-600'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Services Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => (
            <motion.div
              layout
              key={service._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-background border border-gold-100/40 rounded-3xl overflow-hidden luxury-shadow luxury-shadow-hover flex flex-col h-full"
            >
              {/* Image */}
              <div className="h-60 relative overflow-hidden bg-gold-50 shrink-0">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm px-3 py-1 rounded-full border border-gold-100 text-[10px] sm:text-xs font-bold tracking-widest text-gold-600 uppercase">
                  {service.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                <div className="space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 text-sm font-light leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2.5 pt-4 border-t border-gold-50">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/60 leading-snug">
                        <Check className="w-4.5 h-4.5 text-gold-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Section */}
                <div className="pt-6 border-t border-gold-50 mt-8 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-foreground/45 font-medium">Packages from</p>
                    <p className="text-lg sm:text-xl font-bold text-gold-600">₹{service.startingPrice.toLocaleString('en-IN')}</p>
                  </div>
                  <Link
                    href={`/booking?event=${encodeURIComponent(service.category)}`}
                    className="flex items-center gap-1.5 bg-gradient-to-r from-gold-600 to-gold-400 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-full hover:from-gold-700 hover:to-gold-500 transition-all shadow-md shadow-gold-600/10"
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredServices.length === 0 && (
        <div className="text-center py-16 space-y-4 border border-dashed border-gold-200 rounded-3xl">
          <p className="font-serif text-xl text-foreground/60">No services found in this category.</p>
          <button
            onClick={() => setActiveFilter('All')}
            className="text-gold-600 border-b border-gold-600 font-sans text-sm font-semibold uppercase tracking-wider py-0.5"
          >
            Show All Services
          </button>
        </div>
      )}
    </div>
  );
}
