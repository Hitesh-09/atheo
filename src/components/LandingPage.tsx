'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Mail, User } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface LandingPageProps {
  onAuthenticated: (email: string, name?: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onAuthenticated }) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setErrorMsg('');
    setInfoMsg('');

    if (isSupabaseConfigured && supabase) {
      setLoading(true);
      try {
        if (authMode === 'signup') {
          const { data, error } = await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              data: { full_name: name.trim() },
            },
          });
          if (error) {
            setErrorMsg(error.message);
          } else if (data.user && !data.session) {
            setInfoMsg('Check your email to confirm your account, then sign in.');
          } else {
            onAuthenticated(email.trim(), name.trim() || undefined);
          }
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
          if (error) {
            setErrorMsg(error.message);
          } else if (data.user) {
            onAuthenticated(
              data.user.email || email.trim(),
              data.user.user_metadata?.full_name
            );
          }
        }
      } catch (err: unknown) {
        setErrorMsg(err instanceof Error ? err.message : 'Authentication failed');
      } finally {
        setLoading(false);
      }
      return;
    }

    onAuthenticated(email.trim(), name.trim() || undefined);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col">
      {/* Top Navbar */}
      <header className="border-b border-zinc-800/80 px-6 sm:px-10 h-16 flex items-center justify-between max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl tracking-tight text-zinc-100">
            atheo
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/60">
            BETA
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setAuthMode('signin')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              authMode === 'signin'
                ? 'text-zinc-100 bg-zinc-800'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthMode('signup')}
            className="px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-colors"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Main Hero + Auth Split */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-10 py-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left: Hero Copy */}
        <div className="flex-1 space-y-6 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Personal Job Search Workspace</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-100 leading-[1.15]">
            Track every application.
            <br />
            <span className="text-zinc-400">Tailor every cover letter.</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Stop losing off-campus career links in browser bookmarks. Manage your
            applications, attach specific resume versions, and generate
            template-locked PDF cover letters in seconds.
          </p>

          <div className="space-y-2.5 pt-2 text-xs text-zinc-300">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Direct career page links & status tracking</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Resume & CV version vault per company</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>AI Cover Letter Studio with 1-click PDF export</span>
            </div>
          </div>
        </div>

        {/* Right: Authentication Menu Card */}
        <div className="w-full max-w-md bg-[#121216] border border-zinc-800 rounded-2xl p-6 sm:p-7 shadow-2xl">
          {/* Auth Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 bg-[#09090b] p-1 rounded-xl border border-zinc-800 mb-6">
            <button
              type="button"
              onClick={() => setAuthMode('signin')}
              className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                authMode === 'signin'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                authMode === 'signup'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {authMode === 'signup' && (
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Hitesh Kumar"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-600"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-600"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {errorMsg}
              </div>
            )}

            {infoMsg && (
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                {infoMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-colors mt-2 disabled:opacity-50"
            >
              <span>
                {loading
                  ? 'Please wait...'
                  : authMode === 'signin'
                  ? 'Sign In to Workspace'
                  : 'Create Workspace'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-zinc-800/80 text-center">
            <button
              type="button"
              onClick={() => onAuthenticated('guest@atheo.app')}
              className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Continue as Guest →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
