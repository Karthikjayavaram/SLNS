import React from 'react';
import dbConnect from '@/lib/db';
import Service from '@/models/Service';
import ServicesList from '@/components/ServicesList';

// Static fallback items to ensure page loads immediately if MongoDB hasn't connected
const staticFallbackServices = [
  {
    _id: 'w1',
    title: 'Royal Wedding Stage Decoration',
    description: 'A grand wedding stage setup featuring dense fresh floral arrangements, gold-carved pillars, crystals, and high-end spotlights for a royal wedding.',
    category: 'Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600',
    startingPrice: 75000,
    features: ['Grand floral mandap', 'Silk backdrop drapery', 'Chandeliers & up-lighting', 'Sofa/seating arrangement', 'Walkway carpets']
  },
  {
    _id: 's1',
    title: 'Enchanted Floral Stage Decor',
    description: 'Transform banquet hall stages with floral archways, sheer drapes, hanging floral bells, and LED focus lights for an elegant appearance.',
    category: 'Stage',
    imageUrl: 'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&q=80&w=600',
    startingPrice: 35000,
    features: ['Custom fresh/silk flower wall', 'Pedestal arrangements', 'Stage carpeting', 'Accent draping', 'LED warm backdrop lights']
  },
  {
    _id: 'b1',
    title: 'Magical Themed Birthday Setup',
    description: 'Colorful thematic birthday decorations featuring custom balloon arches, banners, cutouts, led numbers, and photo panels.',
    category: 'Birthday',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600',
    startingPrice: 15000,
    features: ['Organic balloon arch', 'Themed character cutouts', 'Cake table props', 'LED age sign', 'Custom welcome board']
  },
  {
    _id: 'e1',
    title: 'Grand Engagement Ring Ceremony Decor',
    description: 'Sleek and romantic ring exchange setups with initial monogram boards, neon lights, pastel drapes, and fresh floral clusters.',
    category: 'Engagement',
    imageUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600',
    startingPrice: 25000,
    features: ['Modern frame backdrop', 'Couple monogram design', 'Warm fairy light strings', 'Fresh flower columns', 'Ring stand decoration']
  },
  {
    _id: 'ba1',
    title: 'Whimsical Balloon & Canopy Decor',
    description: 'Fun organic balloon garlands, ceiling drapes, and elegant ribbon work designed for small halls or home baby showers.',
    category: 'Balloon',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600',
    startingPrice: 8000,
    features: ['Chrome & pastel balloon bunches', 'Helium balloon clusters', 'Ceiling ribbon canopy', 'Table styling', 'On-site cleanup']
  },
  {
    _id: 't1',
    title: 'Traditional Festival & House Warming Theme',
    description: 'Elegant housewarming and traditional festival decor with marigolds, mango leaf hangers, brass samayee, and banana trees.',
    category: 'Theme',
    imageUrl: 'https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&q=80&w=600',
    startingPrice: 12000,
    features: ['Fresh marigold strings', 'Traditional brass urlis', 'Banana stem entry pillars', 'Rangoli floor designs', 'Traditional diwan seating']
  }
];

export const metadata = {
  title: 'Our Decoration Services | SLNS Events',
  description: 'Explore the full range of decoration packages offered by SLNS Events: Wedding Mandaps, Engagement Stages, Birthdays, Balloon setups, and traditional themes.',
};

export default async function ServicesPage() {
  let services = [];

  try {
    await dbConnect();
    const dbServices = await Service.find({}).lean();
    services = dbServices.map((s: any) => ({
      _id: s._id.toString(),
      title: s.title,
      description: s.description,
      category: s.category,
      imageUrl: s.imageUrl,
      startingPrice: s.startingPrice,
      features: s.features || []
    }));
  } catch (error) {
    console.error('Failed to fetch services from DB, loading fallback:', error);
    services = staticFallbackServices;
  }

  if (services.length === 0) {
    services = staticFallbackServices;
  }

  return (
    <section className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
            Exquisite Packages
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Our Decoration Services
          </h1>
          <p className="text-foreground/60 text-sm sm:text-base leading-relaxed">
            From intimate gatherings at home to grand royal wedding stages, we bring attention to detail, premium fresh florals, and luxury props to make your celebrations memorable.
          </p>
        </div>

        {/* Dynamic filterable grid list */}
        <ServicesList initialServices={services} />
      </div>
    </section>
  );
}
