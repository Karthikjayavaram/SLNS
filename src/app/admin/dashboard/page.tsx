'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Check,
  X,
  FileText,
  DollarSign,
  User,
  Phone,
  MapPin,
  Clock,
  Briefcase
} from 'lucide-react';

interface Booking {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  location: string;
  budget?: number;
  specialRequirements?: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
  createdAt: string;
}

interface Service {
  _id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  startingPrice: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'bookings' | 'services' | 'gallery'>('bookings');
  
  // Data States
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  
  // Status Filters / UI States
  const [bookingFilter, setBookingFilter] = useState<'All' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled'>('All');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Form States - Service Creator
  const [serviceForm, setServiceForm] = useState({
    title: '',
    description: '',
    category: 'Wedding',
    imageUrl: '',
    startingPrice: '',
    featuresText: '' // Comma separated features
  });
  const [serviceFile, setServiceFile] = useState<File | null>(null);
  const [serviceMessage, setServiceMessage] = useState({ text: '', isError: false });

  // Form States - Gallery Uploader
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'Wedding',
    imageUrl: '',
    beforeImageUrl: ''
  });
  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [galleryMessage, setGalleryMessage] = useState({ text: '', isError: false });

  // Verification & Fetching
  useEffect(() => {
    const verifyAndFetch = async () => {
      try {
        const authRes = await fetch('/api/auth/verify');
        if (!authRes.ok) {
          router.push('/admin/login');
          return;
        }
        
        // Fetch Bookings
        const bookingsRes = await fetch('/api/bookings');
        if (bookingsRes.ok) {
          const bookingsData = await bookingsRes.json();
          setBookings(bookingsData);
        }
        
        // Fetch Services
        const servicesRes = await fetch('/api/services');
        if (servicesRes.ok) {
          const servicesData = await servicesRes.json();
          setServices(servicesData);
        }
        
      } catch (err) {
        console.error(err);
        router.push('/admin/login');
      } finally {
        setLoading(false);
      }
    };

    verifyAndFetch();
  }, [router]);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Handle Booking Status Update
  const updateBookingStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b._id === id ? { ...b, status: newStatus as any } : b))
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Image Upload helper endpoint caller
  const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/gallery/upload', {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || 'File upload failed');
    }
    const data = await res.json();
    return data.url;
  };

  // Handle Service Submission
  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServiceMessage({ text: '', isError: false });
    setActionLoading(true);

    try {
      let finalImageUrl = serviceForm.imageUrl;
      
      // Upload image first if file is chosen
      if (serviceFile) {
        finalImageUrl = await uploadFile(serviceFile);
      }

      if (!finalImageUrl) {
        throw new Error('Please select an image file to upload or enter an image URL');
      }

      const features = serviceForm.featuresText
        .split(',')
        .map((f) => f.trim())
        .filter((f) => f.length > 0);

      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: serviceForm.title,
          description: serviceForm.description,
          category: serviceForm.category,
          imageUrl: finalImageUrl,
          startingPrice: Number(serviceForm.startingPrice),
          features
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create service');
      }

      setServiceMessage({ text: 'Service created successfully!', isError: false });
      setServices((prev) => [...prev, data.service]);
      
      // Reset form
      setServiceForm({
        title: '',
        description: '',
        category: 'Wedding',
        imageUrl: '',
        startingPrice: '',
        featuresText: ''
      });
      setServiceFile(null);
      // Clear input fields file reference
      const fileInput = document.getElementById('serviceFile') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (err: any) {
      setServiceMessage({ text: err.message || 'Error creating service', isError: true });
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Gallery Submission
  const handleGallerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGalleryMessage({ text: '', isError: false });
    setActionLoading(true);

    try {
      let finalImageUrl = galleryForm.imageUrl;
      let finalBeforeImageUrl = galleryForm.beforeImageUrl;

      // Upload main photo
      if (galleryFile) {
        finalImageUrl = await uploadFile(galleryFile);
      }
      
      // Upload before photo if selected
      if (beforeFile) {
        finalBeforeImageUrl = await uploadFile(beforeFile);
      }

      if (!finalImageUrl) {
        throw new Error('Please select an image file to upload or enter an image URL');
      }

      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: galleryForm.title,
          category: galleryForm.category,
          imageUrl: finalImageUrl,
          beforeImageUrl: finalBeforeImageUrl || undefined
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save gallery item');
      }

      setGalleryMessage({ text: 'Gallery item saved successfully!', isError: false });
      
      // Reset form
      setGalleryForm({
        title: '',
        category: 'Wedding',
        imageUrl: '',
        beforeImageUrl: ''
      });
      setGalleryFile(null);
      setBeforeFile(null);
      
      const fileInput = document.getElementById('galleryFile') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      const beforeInput = document.getElementById('beforeFile') as HTMLInputElement;
      if (beforeInput) beforeInput.value = '';

    } catch (err: any) {
      setGalleryMessage({ text: err.message || 'Error saving gallery item', isError: true });
    } finally {
      setActionLoading(false);
    }
  };

  // Filtered Bookings logic
  const filteredBookings = bookingFilter === 'All'
    ? bookings
    : bookings.filter((b) => b.status === bookingFilter);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-2 border-gold-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="font-sans text-sm text-foreground/50">Loading administrative panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF8F3] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-background border border-gold-100/40 rounded-3xl p-6 shadow-sm">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-wide">SLNS Dashboard</h1>
            <p className="text-xs text-foreground/50 uppercase tracking-widest font-semibold mt-1">
              Event Decoration Administration Portal
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors active:scale-95"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 border-b border-gold-100 pb-2">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl font-sans text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'bookings'
                ? 'border-gold-600 text-gold-600'
                : 'border-transparent text-foreground/60 hover:text-gold-600'
            }`}
          >
            <Calendar className="w-4.5 h-4.5" />
            Customer Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl font-sans text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'services'
                ? 'border-gold-600 text-gold-600'
                : 'border-transparent text-foreground/60 hover:text-gold-600'
            }`}
          >
            <Briefcase className="w-4.5 h-4.5" />
            Manage Services ({services.length})
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl font-sans text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'gallery'
                ? 'border-gold-600 text-gold-600'
                : 'border-transparent text-foreground/60 hover:text-gold-600'
            }`}
          >
            <ImageIcon className="w-4.5 h-4.5" />
            Portfolio Gallery
          </button>
        </div>

        {/* ================= BOOKINGS TAB ================= */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {/* Booking Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-foreground/50 mr-2">Filter status:</span>
              {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((status) => (
                <button
                  key={status}
                  onClick={() => setBookingFilter(status as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border transition-colors ${
                    bookingFilter === status
                      ? 'bg-gold-600 border-gold-600 text-white shadow-sm'
                      : 'bg-background border-gold-100 text-foreground/70 hover:border-gold-300 hover:text-gold-600'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Bookings Card List / Table */}
            <div className="space-y-4">
              {filteredBookings.length === 0 ? (
                <div className="text-center py-16 bg-background border border-gold-100/40 rounded-3xl">
                  <p className="font-serif text-lg text-foreground/50">No bookings match this filter.</p>
                </div>
              ) : (
                filteredBookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="bg-background border border-gold-100/30 rounded-3xl p-6 shadow-sm luxury-shadow flex flex-col lg:flex-row justify-between gap-6"
                  >
                    {/* Customer details */}
                    <div className="space-y-4 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-serif text-xl sm:text-2xl font-bold">{booking.name}</span>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border tracking-wider ${
                          booking.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                          booking.status === 'Confirmed' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                          booking.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                          'bg-rose-50 text-rose-600 border-rose-200'
                        }`}>
                          {booking.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs text-foreground/75">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gold-600 shrink-0" />
                          <a href={`tel:${booking.phone}`} className="hover:underline font-semibold">{booking.phone}</a>
                        </div>
                        {booking.email && (
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-gold-600 shrink-0" />
                            <span>{booking.email}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gold-600 shrink-0" />
                          <span className="font-semibold">{new Date(booking.eventDate).toLocaleDateString('en-US', { dateStyle: 'medium' })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-gold-600 shrink-0" />
                          <span className="uppercase font-semibold text-gold-700">{booking.eventType}</span>
                        </div>
                        <div className="flex items-center gap-2 sm:col-span-2">
                          <MapPin className="w-4 h-4 text-gold-600 shrink-0" />
                          <span>{booking.location}</span>
                        </div>
                        {booking.budget && (
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-gold-600 shrink-0" />
                            <span className="font-semibold text-emerald-700">₹{booking.budget.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                      </div>

                      {booking.specialRequirements && (
                        <div className="bg-gold-50/35 border border-gold-100/30 rounded-2xl p-4 mt-2">
                          <p className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-1">Requirements:</p>
                          <p className="text-sm font-light text-foreground/80 leading-relaxed italic">
                            "{booking.specialRequirements}"
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="lg:self-center flex flex-wrap lg:flex-col gap-2 shrink-0">
                      {booking.status === 'Pending' && (
                        <>
                          <button
                            disabled={actionLoading}
                            onClick={() => updateBookingStatus(booking._id, 'Confirmed')}
                            className="flex-1 flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm disabled:opacity-50"
                          >
                            <Check className="w-4.5 h-4.5" />
                            Confirm
                          </button>
                          <button
                            disabled={actionLoading}
                            onClick={() => updateBookingStatus(booking._id, 'Cancelled')}
                            className="flex-1 flex items-center justify-center gap-2 border border-red-200 hover:bg-red-50 text-red-600 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50"
                          >
                            <X className="w-4.5 h-4.5" />
                            Cancel
                          </button>
                        </>
                      )}
                      
                      {booking.status === 'Confirmed' && (
                        <button
                          disabled={actionLoading}
                          onClick={() => updateBookingStatus(booking._id, 'Completed')}
                          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm disabled:opacity-50"
                        >
                          <Check className="w-4.5 h-4.5" />
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ================= SERVICES TAB ================= */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form to add service (5 cols) */}
            <div className="lg:col-span-5 bg-background border border-gold-100/40 rounded-3xl p-6 shadow-sm space-y-6">
              <h2 className="font-serif text-xl sm:text-2xl font-bold border-b border-gold-50 pb-3 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-gold-600" />
                Add New Service
              </h2>

              {serviceMessage.text && (
                <div className={`p-4 rounded-xl text-sm ${
                  serviceMessage.isError ? 'bg-red-50 border border-red-200 text-red-600' : 'bg-emerald-50 border border-emerald-200 text-emerald-600'
                }`}>
                  {serviceMessage.text}
                </div>
              )}

              <form onSubmit={handleServiceSubmit} className="space-y-4">
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Service Title</label>
                  <input
                    type="text"
                    required
                    value={serviceForm.title}
                    onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                    placeholder="e.g. Luxury Balloon Canopy Decor"
                    className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                    placeholder="Provide a detailed visual explanation of the decor service..."
                    className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Category */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Category</label>
                    <select
                      value={serviceForm.category}
                      onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                      className="w-full px-3 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                    >
                      <option value="Wedding">Wedding</option>
                      <option value="Stage">Stage</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Balloon">Balloon</option>
                      <option value="Theme">Theme</option>
                    </select>
                  </div>

                  {/* Starting Price */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Start Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={serviceForm.startingPrice}
                      onChange={(e) => setServiceForm({ ...serviceForm, startingPrice: e.target.value })}
                      placeholder="Starting price"
                      className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                    />
                  </div>
                </div>

                {/* Features (Bullet points) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Features (Comma separated)</label>
                  <input
                    type="text"
                    value={serviceForm.featuresText}
                    onChange={(e) => setServiceForm({ ...serviceForm, featuresText: e.target.value })}
                    placeholder="e.g. Silk backdrop, Fairy lights, Sofa included"
                    className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                  />
                </div>

                {/* Image Upload */}
                <div className="space-y-1 pt-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Service Banner Photo</label>
                  <input
                    type="file"
                    id="serviceFile"
                    accept="image/*"
                    onChange={(e) => setServiceFile(e.target.files ? e.target.files[0] : null)}
                    className="w-full text-xs font-sans text-foreground/70"
                  />
                  <p className="text-[10px] text-foreground/45 mt-1">Or input a direct image URL below</p>
                  <input
                    type="text"
                    value={serviceForm.imageUrl}
                    onChange={(e) => setServiceForm({ ...serviceForm, imageUrl: e.target.value })}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full px-4 py-2 text-xs rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans text-xs font-bold uppercase tracking-widest py-3.5 rounded-xl hover:from-gold-700 hover:to-gold-500 transition-all shadow-md disabled:opacity-50"
                >
                  {actionLoading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    'Create Service'
                  )}
                </button>
              </form>
            </div>

            {/* List of services (7 cols) */}
            <div className="lg:col-span-7 bg-background border border-gold-100/40 rounded-3xl p-6 shadow-sm space-y-6 max-h-[75vh] overflow-y-auto">
              <h2 className="font-serif text-xl sm:text-2xl font-bold border-b border-gold-50 pb-3">Existing Catalog</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service) => (
                  <div key={service._id} className="border border-gold-100/40 rounded-2xl overflow-hidden bg-gold-50/10 flex flex-col justify-between">
                    <img src={service.imageUrl} alt={service.title} className="w-full h-36 object-cover" />
                    <div className="p-4 space-y-2">
                      <span className="text-[9px] uppercase tracking-wider text-gold-600 font-bold bg-gold-50 border border-gold-200/50 px-2 py-0.5 rounded-full">{service.category}</span>
                      <h4 className="font-serif text-base font-bold truncate">{service.title}</h4>
                      <p className="text-xs text-foreground/50 line-clamp-2 leading-relaxed">{service.description}</p>
                      <p className="text-sm font-bold text-gold-600 pt-2 border-t border-gold-50">Starts: ₹{service.startingPrice.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= GALLERY TAB ================= */}
        {activeTab === 'gallery' && (
          <div className="max-w-2xl mx-auto bg-background border border-gold-100/40 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
            <h2 className="font-serif text-xl sm:text-2xl font-bold border-b border-gold-50 pb-3 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-gold-600" />
              Upload Portfolio Image
            </h2>

            {galleryMessage.text && (
              <div className={`p-4 rounded-xl text-sm ${
                galleryMessage.isError ? 'bg-red-50 border border-red-200 text-red-600' : 'bg-emerald-50 border border-emerald-200 text-emerald-600'
              }`}>
                {galleryMessage.text}
              </div>
            )}

            <form onSubmit={handleGallerySubmit} className="space-y-4">
              {/* Photo Title */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Photo Title / Couple Name</label>
                <input
                  type="text"
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  placeholder="e.g. Amit & Priya Engagement Stage Setup"
                  className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Category</label>
                  <select
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    className="w-full px-3 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Stage">Stage</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Balloon">Balloon</option>
                    <option value="Theme">Theme</option>
                  </select>
                </div>
              </div>

              {/* Main Image Upload */}
              <div className="space-y-1 pt-2 border-t border-gold-50">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Main Decoration Photo (After)</label>
                <input
                  type="file"
                  id="galleryFile"
                  accept="image/*"
                  onChange={(e) => setGalleryFile(e.target.files ? e.target.files[0] : null)}
                  className="w-full text-xs font-sans text-foreground/70"
                />
                <p className="text-[10px] text-foreground/45 mt-1">Or input direct URL:</p>
                <input
                  type="text"
                  value={galleryForm.imageUrl}
                  onChange={(e) => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full px-4 py-2 text-xs rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500"
                />
              </div>

              {/* Before Image Upload (Optional for Before/After) */}
              <div className="space-y-1 pt-4 border-t border-gold-50">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/75 block">Before Decoration Photo (Optional)</label>
                <input
                  type="file"
                  id="beforeFile"
                  accept="image/*"
                  onChange={(e) => setBeforeFile(e.target.files ? e.target.files[0] : null)}
                  className="w-full text-xs font-sans text-foreground/70"
                />
                <p className="text-[10px] text-foreground/45 mt-1">Or input direct URL:</p>
                <input
                  type="text"
                  value={galleryForm.beforeImageUrl}
                  onChange={(e) => setGalleryForm({ ...galleryForm, beforeImageUrl: e.target.value })}
                  placeholder="https://example.com/before-photo.jpg"
                  className="w-full px-4 py-2 text-xs rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans focus:outline-none focus:ring-1 focus:ring-gold-500"
                />
              </div>

              <button
                type="submit"
                disabled={actionLoading}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans text-xs font-bold uppercase tracking-widest py-3.5 rounded-xl hover:from-gold-700 hover:to-gold-500 transition-all shadow-md disabled:opacity-50"
              >
                {actionLoading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  'Upload Photo'
                )}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
