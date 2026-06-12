import React from 'react';
import dbConnect from '@/lib/db';
import GalleryItem from '@/models/GalleryItem';
import GalleryView from '@/components/GalleryView';

const staticFallbackGallery = [
  {
    _id: 'g1',
    title: 'Royal Wedding Mandap Setup',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800',
    category: 'Wedding',
  },
  {
    _id: 'g2',
    title: 'Enchanted Garden Reception Stage',
    imageUrl: 'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&q=80&w=800',
    category: 'Stage',
    beforeImageUrl: 'https://images.unsplash.com/photo-1541976844346-f18aeac57b06?auto=format&fit=crop&q=80&w=800', // Empty banquet stage
  },
  {
    _id: 'g3',
    title: 'Elegant Reception Table Floral Decor',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    category: 'Wedding',
  },
  {
    _id: 'g4',
    title: 'Jungle Canopy Theme 1st Birthday',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800',
    category: 'Birthday',
  },
  {
    _id: 'g5',
    title: 'Elegant Ring Exchange Floral Backdrop',
    imageUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800',
    category: 'Engagement',
  },
  {
    _id: 'g6',
    title: 'Chrome Balloon Arch Garland',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800',
    category: 'Balloon',
  },
  {
    _id: 'g7',
    title: 'Traditional Mango Leaf Housewarming Entrance',
    imageUrl: 'https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&q=80&w=800',
    category: 'Theme',
  }
];

export const metadata = {
  title: 'Our Decoration Portfolio | SLNS Events',
  description: 'Explore photographs and before/after comparisons of past wedding stages, mandaps, birthday canopies, and balloon arrangements decorated by SLNS Events.',
};

export default async function GalleryPage() {
  let galleryItems = [];

  try {
    await dbConnect();
    const dbItems = await GalleryItem.find({}).sort({ createdAt: -1 }).lean();
    galleryItems = dbItems.map((item: any) => ({
      _id: item._id.toString(),
      title: item.title,
      imageUrl: item.imageUrl,
      category: item.category,
      beforeImageUrl: item.beforeImageUrl
    }));
  } catch (error) {
    console.error('Failed to fetch gallery items, falling back to static portfolio:', error);
    galleryItems = staticFallbackGallery;
  }

  if (galleryItems.length === 0) {
    galleryItems = staticFallbackGallery;
  }

  return (
    <section className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
            Visual Portfolio
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Our Work Gallery
          </h1>
          <p className="text-foreground/60 text-sm sm:text-base leading-relaxed">
            Take a look at some of the beautiful moments we designed. You can click on any card to view it in full screen, or interact with our before/after sliders to see the transformations.
          </p>
        </div>

        {/* Dynamic client filter and slider gallery */}
        <GalleryView initialItems={galleryItems} />
      </div>
    </section>
  );
}
