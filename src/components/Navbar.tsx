'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Book Decor', path: '/booking' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when page changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-gold-100/50 py-3 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex flex-col group">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-gold-600 transition-colors group-hover:text-gold-500">
              SLNS
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] -mt-1 text-foreground/60">
              Events & Decors
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`relative font-sans text-sm font-medium tracking-wider uppercase transition-colors hover:text-gold-600 py-1 ${
                    isActive ? 'text-gold-600' : 'text-foreground/80'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
            
            {/* Quick Action Button */}
            <Link
              href="/booking"
              className="flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full hover:from-gold-700 hover:to-gold-500 transition-all duration-300 shadow-md hover:shadow-lg shadow-gold-600/10"
            >
              <Calendar className="w-4 h-4" />
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground focus:outline-none p-1.5 rounded-md hover:bg-gold-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-background border-b border-gold-100 overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`block px-3 py-3 rounded-xl font-sans text-base font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-gold-50 text-gold-600 border-l-4 border-gold-600 pl-4'
                        : 'text-foreground/80 hover:bg-gold-50/50 hover:text-gold-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-gold-50 px-3 flex flex-col gap-3">
                <Link
                  href="/booking"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans font-bold uppercase tracking-wider py-3 rounded-xl shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  Book Free Consultation
                </Link>
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 border border-gold-200 text-gold-600 font-sans font-bold uppercase tracking-wider py-3 rounded-xl bg-gold-50/30"
                >
                  <Phone className="w-4 h-4" />
                  Call Us Directly
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
