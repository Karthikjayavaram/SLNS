'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Calendar } from 'lucide-react';

export default function StickyContact() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-gold-100 shadow-xl md:hidden px-4 py-2 flex items-center justify-between gap-3">
      {/* Click to Call */}
      <a
        href="tel:+919876543210"
        className="flex-1 flex items-center justify-center gap-2 bg-gold-50 border border-gold-200 text-gold-700 py-3 px-2 rounded-xl text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
      >
        <Phone className="w-4 h-4 text-gold-600" />
        Call Us
      </a>

      {/* Click to WhatsApp */}
      <a
        href="https://wa.me/919876543210?text=Hi%20SLNS%20Events%2C%20I%20am%20interested%20in%20your%20decoration%20services!"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-2 rounded-xl text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.419 5.422.002 12.079 0c3.223.001 6.253 1.258 8.53 3.539 2.278 2.281 3.532 5.313 3.53 8.538-.005 6.658-5.424 12.077-12.083 12.077-1.996-.001-3.955-.5-5.698-1.448L0 24zm6.59-4.846c1.6.95 3.498 1.45 5.482 1.451 5.58 0 10.121-4.542 10.125-10.126.002-2.704-1.047-5.247-2.955-7.158C17.332 1.41 14.793.36 12.09.361c-5.584 0-10.133 4.545-10.137 10.129-.001 1.99.52 3.935 1.507 5.641L2.4 20.25l4.247-1.096z" />
        </svg>
        WhatsApp
      </a>

      {/* Book Now */}
      <Link
        href="/booking"
        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white py-3 px-2 rounded-xl text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform shadow-md shadow-gold-600/10"
      >
        <Calendar className="w-4 h-4" />
        Book Now
      </Link>
    </div>
  );
}
