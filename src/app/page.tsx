import React from 'react';
import Link from 'next/link';
import { Calendar, Phone, ArrowRight, Check } from 'lucide-react';
import HeroSlideshow from '@/components/HeroSlideshow';
import TestimonialSlider from '@/components/TestimonialSlider';
import dbConnect from '@/lib/db';
import Service from '@/models/Service';
import { useSeo } from '@/lib/seo';

// High-end static fallback services in case MongoDB connection has issues
const fallbackServices = [
  {
    _id: '1',
    title: 'Royal Wedding Decoration',
    description: 'Create a magical setting for your special day with our signature royal wedding stage decoration, elegant mandaps, premium floral gates, and fairy-tale aisle runners.',
    category: 'Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600',
    startingPrice: 75000,
    features: ['Exquisite Grand Stage Backdrop Design', 'Fresh Premium Floral Mandap/Altar Setup', 'Custom Ambient Up-lighting & Chandeliers']
  },
  {
    _id: '2',
    title: 'Enchanted Floral Stage Decor',
    description: 'Transform any banquet hall stage into a breathtaking garden sanctuary featuring custom pastel backdrops, high-density floral walls, and romantic light installations.',
    category: 'Stage',
    imageUrl: 'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&q=80&w=600',
    startingPrice: 35000,
    features: ['Premium Silk & Fresh Floral Wall Backdrop', 'Elegantly Styled Initial Monograms', 'Complete Stage Floor Carpeting & Stairs']
  },
  {
    _id: '3',
    title: 'Magical Themed Birthday Parties',
    description: 'Bring your child’s dreams to life with immersive themed birthday setups, complete with balloon arches, character cutouts, personalized welcome boards, and photo booths.',
    category: 'Birthday',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600',
    startingPrice: 15000,
    features: ['Custom Themed Flex/Vinyl Backdrop', 'Grand Organic Balloon Arch & Balloon Pillars', 'Cake Table Styling with Props']
  }
];

export default async function HomePage() {
  let featuredServices = [];
  
  try {
    await dbConnect();
    // Fetch top 3 services
    const dbServices = await Service.find({}).limit(3).lean();
    featuredServices = dbServices.map((s: any) => ({
      _id: s._id.toString(),
      title: s.title,
      description: s.description,
      category: s.category,
      imageUrl: s.imageUrl,
      startingPrice: s.startingPrice,
      features: s.features || []
    }));
  } catch (error) {
    console.error('[Database Error] Falling back to static services content:', error);
    featuredServices = fallbackServices;
  }

  if (featuredServices.length === 0) {
    featuredServices = fallbackServices;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {useSeo({ title: 'SLNS - Premium Event Decoration', description: 'Family-run event decoration business offering luxurious wedding, stage, birthday, and themed decor services.', image: undefined })}
      {/* Hero Slideshow Section */}
      <HeroSlideshow />

      {/* Intro / Welcome Section */}
      <section className="py-20 bg-background text-foreground relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Visuals */}
            <div className="relative flex justify-center items-center">
              <div className="absolute inset-0 bg-gold-200/20 blur-3xl rounded-full scale-75 -z-10" />
              <div className="grid grid-cols-2 gap-4 max-w-md w-full">
                <img
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=350"
                  alt="Wedding floral arch"
                  className="rounded-3xl border border-gold-200/50 shadow-md transform rotate-[-2deg] object-cover h-64 w-full"
                />
                <img
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=350"
                  alt="Dining table setting decor"
                  className="rounded-3xl border border-gold-200/50 shadow-md transform rotate-[3deg] translate-y-8 object-cover h-64 w-full"
                />
              </div>
            </div>

            {/* Introduction Copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-50 border border-gold-200 text-gold-600">
                <span className="text-[10px] font-sans font-bold tracking-widest uppercase">
                  Our Story
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide leading-tight">
                Crafting Grand Decor For Your Precious Moments
              </h2>
              <p className="text-foreground/75 leading-relaxed font-light">
                At <strong>SLNS Events</strong>, we believe every family milestone is a canvas for beauty. Over the years, our family-run event decoration business has styled elegant stages, romantic wedding mandaps, vibrant birthday themes, and balloon arrangements in Bengaluru.
              </p>
              <p className="text-foreground/75 leading-relaxed font-light">
                We handle everything from on-site floral styling and drapery structures to lighting setups and dismantling, leaving you completely free to enjoy your celebration with peace of mind.
              </p>
              
              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="flex items-center gap-2 border-b-2 border-gold-600 text-gold-600 hover:text-gold-500 font-sans font-bold uppercase tracking-wider py-1 text-sm transition-all"
                >
                  Contact our designers
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20 bg-[#FBF8F3] border-t border-b border-gold-100/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
              What We Do Best
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide">
              Featured Event Services
            </h2>
            <p className="text-foreground/60 text-sm sm:text-base leading-relaxed">
              Explore our range of premium decoration services, custom-tailored to suit your preferences and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div
                key={service._id}
                className="bg-background border border-gold-100/40 rounded-3xl overflow-hidden luxury-shadow luxury-shadow-hover flex flex-col h-full"
              >
                {/* Service Image */}
                <div className="h-64 relative overflow-hidden bg-gold-50 shrink-0">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full border border-gold-100 text-[10px] sm:text-xs font-bold tracking-widest text-gold-600 uppercase">
                    {service.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                  <div className="space-y-4">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground hover:text-gold-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-foreground/70 text-sm font-light leading-relaxed">
                      {service.description}
                    </p>
                    
                    {/* Features checklist */}
                    <ul className="space-y-2 pt-2 border-t border-gold-50">
                      {service.features.slice(0, 3).map((feat: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-foreground/60 leading-tight">
                          <Check className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 border-t border-gold-50 mt-6 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-foreground/45 font-medium">Starting from</p>
                      <p className="text-lg font-bold text-gold-600">₹{service.startingPrice.toLocaleString('en-IN')}</p>
                    </div>
                    <Link
                      href="/booking"
                      className="flex items-center gap-1 bg-gold-600 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-full hover:bg-gold-700 transition-colors shadow-md shadow-gold-600/5"
                    >
                      Book Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 border border-gold-300 text-gold-600 font-sans text-xs font-bold uppercase tracking-widest px-8 py-4.5 rounded-full bg-transparent hover:bg-gold-50/50 hover:border-gold-500 transition-all"
            >
              Browse All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gold-50/25 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
              Client Love
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide">
              Trusted By Loving Families
            </h2>
            <p className="text-foreground/60 text-sm sm:text-base leading-relaxed">
              Read how we helped design unforgettable memories for weddings, engagements, and birthdays.
            </p>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="py-16 gold-gradient-dark text-white text-center relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wider text-gold-300">
            Let's Style Your Dream Celebration
          </h2>
          <p className="max-w-xl mx-auto text-white/80 font-sans text-sm sm:text-base font-light leading-relaxed">
            Schedule a free consultation call. Our designers will sit down with you, understand your vision, and draft customized stage, floral, or balloon decor packages.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/booking"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-300 text-foreground font-sans text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full hover:from-gold-600 hover:to-gold-400 transition-all shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              Book Consultation
            </Link>
            <a
              href="tel:+919876543210"
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-white/30 text-white font-sans text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 transition-all"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              Call +91 98765 43210
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
