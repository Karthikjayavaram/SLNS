'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sliders, Eye } from 'lucide-react';

interface GalleryItem {
  _id: string;
  title?: string;
  imageUrl: string;
  category: string;
  beforeImageUrl?: string;
}

interface GalleryViewProps {
  initialItems: GalleryItem[];
}

const categories = ['All', 'Wedding', 'Stage', 'Birthday', 'Engagement', 'Balloon', 'Theme'];

export default function GalleryView({ initialItems }: GalleryViewProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [sliderVal, setSliderVal] = useState<number>(50); // for before-after slider

  const filteredItems = activeFilter === 'All'
    ? initialItems
    : initialItems.filter(item => item.category.toLowerCase() === activeFilter.toLowerCase());

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setSliderVal(50); // reset slider to center on open
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
      setSliderVal(50);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1
      );
      setSliderVal(50);
    }
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="space-y-12">
      {/* Category Filters */}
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

      {/* Grid of items */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => openLightbox(index)}
              className="group relative h-80 rounded-3xl overflow-hidden border border-gold-100/40 bg-gold-50 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.title || 'Event decoration'}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Badges / Indicators */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full border border-gold-100 text-[10px] font-bold tracking-widest text-gold-600 uppercase">
                  {item.category}
                </span>
                {item.beforeImageUrl && (
                  <span className="bg-gold-600 text-white flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                    <Sliders className="w-3 h-3" />
                    Before/After
                  </span>
                )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white space-y-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gold-500 text-white mb-2">
                    <Eye className="w-4 h-4" />
                  </span>
                  <h3 className="font-serif text-lg font-bold">
                    {item.title || `${item.category} Decor`}
                  </h3>
                  <p className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                    {item.beforeImageUrl ? 'View Before/After Comparison' : 'View Fullscreen'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-16 space-y-4 border border-dashed border-gold-200 rounded-3xl">
          <p className="font-serif text-xl text-foreground/60">No portfolio images found in this category.</p>
          <button
            onClick={() => setActiveFilter('All')}
            className="text-gold-600 border-b border-gold-600 font-sans text-sm font-semibold uppercase tracking-wider py-0.5"
          >
            Show All Items
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/15 transition-all"
              aria-label="Close viewer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Control */}
            <button
              onClick={prevImage}
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/15 transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Interactive Box */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col justify-center items-center gap-4 relative"
            >
              {activeItem.beforeImageUrl ? (
                /* BEFORE/AFTER DRAG SLIDER */
                <div className="relative w-full max-h-[70vh] aspect-[4/3] rounded-2xl overflow-hidden border border-gold-400/35 select-none bg-zinc-900">
                  {/* AFTER IMAGE (Background) */}
                  <img
                    src={activeItem.imageUrl}
                    alt="After decoration setup"
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />
                  <div className="absolute bottom-4 right-4 z-20 bg-black/70 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded border border-white/20">
                    After
                  </div>

                  {/* BEFORE IMAGE (Foreground clipped container) */}
                  <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    style={{ width: `${sliderVal}%` }}
                  >
                    <img
                      src={activeItem.beforeImageUrl}
                      alt="Before decoration empty stage"
                      className="absolute left-0 top-0 w-full h-full object-contain max-w-none"
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 z-20 bg-gold-600/90 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded border border-gold-400/20">
                    Before
                  </div>

                  {/* Vertical Sliding line */}
                  <div
                    className="absolute top-0 bottom-0 w-[2px] bg-white cursor-ew-resize z-20"
                    style={{ left: `${sliderVal}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg border border-gold-200">
                      <Sliders className="w-4 h-4 text-gold-600" />
                    </div>
                  </div>

                  {/* Transparent HTML Input Range Slider overlay for touch support */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderVal}
                    onChange={(e) => setSliderVal(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  />
                </div>
              ) : (
                /* STANDARD IMAGE VIEW */
                <div className="relative w-full max-h-[70vh] aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.title || 'Gallery item'}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              {/* Title & Info Panel */}
              <div className="text-center text-white space-y-1 mt-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold-300">
                  {activeItem.title || `${activeItem.category} Design`}
                </h3>
                <p className="text-white/60 text-xs sm:text-sm tracking-wider uppercase font-semibold">
                  Category: {activeItem.category}
                </p>
                {activeItem.beforeImageUrl && (
                  <p className="text-gold-400 text-xs mt-1 animate-pulse">
                    Drag/slide left or right to compare before & after
                  </p>
                )}
              </div>
            </div>

            {/* Right Control */}
            <button
              onClick={nextImage}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/15 transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
