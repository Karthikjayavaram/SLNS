import React, { Suspense } from 'react';
import BookingForm from '@/components/BookingForm';

export const metadata = {
  title: 'Book Decoration Service | SLNS Events',
  description: 'Submit a request to book SLNS decoration services. Tell us about your wedding stage, birthday party, or engagement dates, location, and budget.',
};

export default function BookingPage() {
  return (
    <section className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
            Reservations
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Book Our Services
          </h1>
          <p className="text-foreground/60 text-sm sm:text-base leading-relaxed">
            Ready to design your beautiful moment? Fill out the form below with your event details. We will check availability for your date and get back to you within 24 hours.
          </p>
        </div>

        {/* Form wrapped in Suspense boundary for Next.js App Router query reading compatibility */}
        <Suspense
          fallback={
            <div className="max-w-3xl mx-auto p-12 text-center border border-gold-100 rounded-3xl bg-background shadow-md">
              <div className="w-10 h-10 border-2 border-gold-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="font-sans text-sm text-foreground/50">Loading Booking Form...</p>
            </div>
          }
        >
          <BookingForm />
        </Suspense>
      </div>
    </section>
  );
}
