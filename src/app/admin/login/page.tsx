'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, KeyRound, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Invalid username or password');
      }

      // Successful login - redirect to dashboard
      router.push('/admin/dashboard');
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full bg-background border border-gold-100/40 rounded-3xl p-8 sm:p-10 luxury-shadow relative overflow-hidden">
        {/* Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-50 border border-gold-200 text-gold-600">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-wide">Staff Access</h1>
          <p className="text-foreground/50 text-xs uppercase tracking-widest font-semibold">
            SLNS Administration
          </p>
        </div>

        {/* Error alert */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs sm:text-sm flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Username */}
          <div className="space-y-2">
            <label htmlFor="username" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-gold-600" />
              Username
            </label>
            <input
              type="text"
              id="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/70 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-gold-600" />
              Password
            </label>
            <input
              type="password"
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter security password"
              className="w-full px-4 py-3 rounded-xl border border-gold-100/70 bg-gold-50/15 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 text-white font-sans text-sm font-bold uppercase tracking-widest py-4 rounded-xl hover:from-gold-700 hover:to-gold-500 transition-all shadow-md active:scale-[0.98]"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Secure Login'
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
