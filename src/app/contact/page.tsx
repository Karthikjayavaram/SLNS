'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock API call to simulate sending message
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold-600 uppercase">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Contact SLNS Events
          </h1>
          <p className="text-foreground/60 text-sm sm:text-base leading-relaxed">
            Have questions about pricing, availability, or themes? Send us a message, email us, or chat directly via phone or WhatsApp. We are here to help plan your perfect setup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info (4 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">Contact Information</h2>
            
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-foreground/70 mb-1">Office Address</h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    123 Celebration Avenue, Indiranagar, Bengaluru, Karnataka 560038
                  </p>
                </div>
              </div>

              {/* Call */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-foreground/70 mb-1">Call Us</h3>
                  <a href="tel:+919876543210" className="text-sm text-gold-600 hover:text-gold-700 font-bold block mb-1">
                    +91 98765 43210
                  </a>
                  <p className="text-xs text-foreground/50">Consultant Hot-line (9 AM - 8 PM)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-foreground/70 mb-1">Email Us</h3>
                  <a href="mailto:info@slnsevents.com" className="text-sm text-gold-600 hover:text-gold-700 font-bold">
                    info@slnsevents.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-foreground/70 mb-1">Business Hours</h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    Mon - Sat: 9:00 AM - 8:00 PM <br />
                    Sunday: 10:00 AM - 5:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Button Box */}
            <div className="p-6 bg-[#FBF8F3] border border-gold-100/40 rounded-3xl space-y-4">
              <h3 className="font-serif text-lg font-bold text-foreground">Need Instant Answers?</h3>
              <p className="text-xs text-foreground/60 leading-relaxed">
                Connect directly with our decoration coordinators on WhatsApp for quick estimates.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/919876543210?text=Hi%20SLNS%20Events%2C%20I%20have%20an%20inquiry%20regarding%20event%20decorations."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
                >
                  WhatsApp Chat
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex-1 flex items-center justify-center gap-2 border border-gold-300 text-gold-700 py-3 px-4 rounded-xl bg-white hover:bg-gold-50 text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
                >
                  Call Directly
                </a>
              </div>
            </div>
          </div>

          {/* Right: Message Form (7 cols) */}
          <div className="lg:col-span-7 bg-background border border-gold-100/40 rounded-3xl p-6 sm:p-10 luxury-shadow relative overflow-hidden">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col justify-center items-center text-center space-y-4 py-12"
              >
                <div className="w-16 h-16 rounded-full bg-gold-50 border border-gold-200/50 flex items-center justify-center text-gold-600">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-2xl font-bold">Message Sent Successfully!</h3>
                <p className="text-sm text-foreground/75 max-w-sm leading-relaxed">
                  Thank you for writing to SLNS Events. We will read your inquiry and reply to your email or call you back shortly.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-4 bg-gold-50 border border-gold-200 text-gold-700 font-sans text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-gold-100"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6 pb-3 border-b border-gold-50 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-gold-600" />
                  Send Us A Message
                </h2>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Rajesh Kumar"
                      className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rajesh@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
                    Subject / Inquiry Category
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Wedding Mandap Decor Price Package"
                    className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70">
                    Your Message Detail
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your details here..."
                    className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans text-sm font-bold uppercase tracking-widest py-4 rounded-xl hover:from-gold-700 hover:to-gold-500 transition-all shadow-md"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {loading ? 'Sending Message...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Embedded Map Section */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-center">Locate Our Office</h2>
          <div className="h-96 w-full rounded-3xl overflow-hidden border border-gold-100 shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m2!1s0x3bae1670d9b44e6d%3A0xf8dfc3e8517e4fe0!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SLNS Events Google Maps Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
