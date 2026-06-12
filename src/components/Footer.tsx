import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1C1A17] text-white/80 pt-16 pb-8 border-t border-gold-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-widest text-gold-400">
                SLNS
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] -mt-1 text-white/50">
                Events & Decors
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mt-2">
              We design your beautiful moments. From traditional weddings to modern themed parties, we bring premium craftsmanship and floral design elegance to your celebrations.
            </p>
          </div>

          {/* Column 2: Our Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wider text-gold-400 mb-6">
              Decoration Services
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/services" className="hover:text-gold-400 transition-colors">
                  Wedding Decoration
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-400 transition-colors">
                  Engagement Ceremonies
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-400 transition-colors">
                  Stage & Mandap Styling
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-400 transition-colors">
                  Themed Birthdays & Canopies
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-400 transition-colors">
                  Balloon Arches & Backdrops
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wider text-gold-400 mb-6">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span>123 Celebration Avenue, Indiranagar, Bengaluru, Karnataka 560038</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-gold-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 shrink-0" />
                <a href="mailto:info@slnsevents.com" className="hover:text-gold-400 transition-colors">
                  info@slnsevents.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Hours & Business */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wider text-gold-400 mb-6">
              Business Hours
            </h3>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Our consultants are available 7 days a week to plan your grand events.
            </p>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span>Mon - Sat:</span>
                <span className="text-gold-400">9:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-gold-400">10:00 AM - 5:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-white/55 gap-4">
          <p>© {new Date().getFullYear()} SLNS Events. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>for beautiful moments.</span>
          </div>
          <div className="flex gap-6">
            <Link href="/admin" className="hover:text-gold-400 transition-colors font-medium">
              Admin Access
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
