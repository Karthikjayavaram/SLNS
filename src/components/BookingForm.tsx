'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Calendar, Phone, MapPin, User, DollarSign, Edit3, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const eventTypes = [
  'Wedding',
  'Stage',
  'Birthday',
  'Engagement',
  'Balloon',
  'Theme Decor',
  'Other'
];

export default function BookingForm() {
  const searchParams = useSearchParams();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    location: '',
    budget: '',
    specialRequirements: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Prefill Event Type from query param
  useEffect(() => {
    const eventParam = searchParams.get('event');
    if (eventParam) {
      // Find matching type (case-insensitive)
      const matched = eventTypes.find(
        (t) => t.toLowerCase() === eventParam.toLowerCase() || 
               t.toLowerCase().startsWith(eventParam.toLowerCase().split(' ')[0])
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, eventType: matched }));
      }
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    // Phone validation
    const phoneRegex = /^[0-9+\s-]{8,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.eventType) newErrors.eventType = 'Please select an event type';
    
    // Date validation
    if (!formData.eventDate) {
      newErrors.eventDate = 'Event date is required';
    } else {
      const selectedDate = new Date(formData.eventDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.eventDate = 'Event date cannot be in the past';
      }
    }

    if (!formData.location.trim()) newErrors.location = 'Location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit booking request');
      }

      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto bg-background border border-gold-200/50 rounded-3xl p-8 sm:p-12 text-center luxury-shadow space-y-6"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold-50 text-gold-600 border border-gold-200/40">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide">
          Booking Request Received!
        </h2>
        <div className="text-foreground/75 space-y-4 max-w-md mx-auto leading-relaxed text-sm sm:text-base">
          <p>
            Thank you, <strong className="text-gold-600">{formData.name}</strong>. We have successfully recorded your decoration inquiry for <strong className="text-gold-600">{formData.eventType}</strong> on <strong>{new Date(formData.eventDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</strong>.
          </p>
          <p>
            If you provided an email address ({formData.email || 'N/A'}), a summary has been sent. Our team will contact you shortly at <strong>{formData.phone}</strong> to present design portfolios and pricing.
          </p>
        </div>

        <div className="pt-6 border-t border-gold-50 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => {
              setSuccess(false);
              setFormData({
                name: '',
                phone: '',
                email: '',
                eventType: '',
                eventDate: '',
                location: '',
                budget: '',
                specialRequirements: ''
              });
            }}
            className="bg-gold-50 border border-gold-200 text-gold-700 font-sans font-bold uppercase tracking-wider py-3.5 px-6 rounded-xl hover:bg-gold-100 transition-colors"
          >
            Submit Another Request
          </button>
          <Link
            href="/gallery"
            className="bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans font-bold uppercase tracking-wider py-3.5 px-6 rounded-xl hover:from-gold-700 hover:to-gold-500 transition-all shadow-md shadow-gold-600/10"
          >
            Browse Portfolio
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-background border border-gold-100/40 rounded-3xl p-6 sm:p-10 luxury-shadow">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6 pb-3 border-b border-gold-50 flex items-center gap-2">
          <Edit3 className="w-6 h-6 text-gold-600" />
          Request Decor Consultation
        </h2>

        {submitError && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {submitError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <label htmlFor="name" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-gold-600" />
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rajesh Kumar"
              className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 ${
                errors.name ? 'border-red-500 bg-red-50/20' : 'border-gold-100/70 bg-gold-50/15'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label htmlFor="phone" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-gold-600" />
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +91 98765 43210"
              className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 ${
                errors.phone ? 'border-red-500 bg-red-50/20' : 'border-gold-100/70 bg-gold-50/15'
              }`}
            />
            {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
              Email Address (Optional)
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. rajesh@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
            />
          </div>

          {/* Event Type */}
          <div className="space-y-2">
            <label htmlFor="eventType" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
              Event Type <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="eventType"
                name="eventType"
                required
                value={formData.eventType}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 appearance-none ${
                  errors.eventType ? 'border-red-500 bg-red-50/20' : 'border-gold-100/70 bg-gold-50/15'
                }`}
              >
                <option value="">Select Event Category</option>
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            {errors.eventType && <p className="text-red-500 text-xs">{errors.eventType}</p>}
          </div>

          {/* Event Date */}
          <div className="space-y-2">
            <label htmlFor="eventDate" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold-600" />
              Event Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="eventDate"
              name="eventDate"
              required
              value={formData.eventDate}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 ${
                errors.eventDate ? 'border-red-500 bg-red-50/20' : 'border-gold-100/70 bg-gold-50/15'
              }`}
            />
            {errors.eventDate && <p className="text-red-500 text-xs">{errors.eventDate}</p>}
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <label htmlFor="budget" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-gold-600" />
              Estimated Budget (₹ INR)
            </label>
            <input
              type="number"
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="e.g. 50000"
              className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
            />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label htmlFor="location" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
            Event Venue & Location <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="location"
            name="location"
            required
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Royal Orchid Hall, Indiranagar, Bengaluru"
            className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 ${
              errors.location ? 'border-red-500 bg-red-50/20' : 'border-gold-100/70 bg-gold-50/15'
            }`}
          />
          {errors.location && <p className="text-red-500 text-xs">{errors.location}</p>}
        </div>

        {/* Special Requirements */}
        <div className="space-y-2">
          <label htmlFor="specialRequirements" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
            Special Decoration Requirements (Themes, colors, flower preferences)
          </label>
          <textarea
            id="specialRequirements"
            name="specialRequirements"
            rows={4}
            value={formData.specialRequirements}
            onChange={handleChange}
            placeholder="e.g. We would like a pastel pink floral backdrop with warm fairy lights. Need initial monograms placed in the center."
            className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 resize-none"
          />
        </div>

        {/* Submit */}
        <div className="pt-4 text-center">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans text-sm font-bold uppercase tracking-widest px-10 py-4.5 rounded-full hover:from-gold-700 hover:to-gold-500 transition-all shadow-md shadow-gold-600/10 disabled:opacity-50"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            {loading ? 'Submitting request...' : 'Submit Booking Request'}
          </button>
        </div>
      </form>
    </div>
  );
}
