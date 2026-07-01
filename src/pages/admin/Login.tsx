import { useState, useEffect } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, User, ArrowRight, ShieldAlert, Sparkles, Fingerprint } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ADMIN_EMAIL_DOMAIN } from '@/src/lib/adminConfig';
import { loginWithJwt } from '@/src/lib/jwtAuth';
import { useAuth } from '@/src/services/AuthContext';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user, isAdmin, loading, refreshSession } = useAuth();

  useEffect(() => {
    if (!loading && user && isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [user, isAdmin, loading, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await loginWithJwt(email, password);
      await refreshSession();
      navigate('/admin', { replace: true });
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
      setIsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-b-2 border-primary-gold rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-gold/5 blur-[120px] -z-10 rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-zinc-900 border border-primary-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Fingerprint className="text-primary-gold" size={32} />
          </div>
          <span className="section-label">Admin Portal</span>
          <h1 className="text-2xl font-serif font-bold">Command <span className="gold-gradient">Center</span></h1>
        </div>

        <div className="luxury-card p-6 md:p-8">
          <form onSubmit={handleLogin} className="space-y-5 relative z-10">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg flex items-start gap-2"
                >
                  <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">Username / Email</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" size={16} />
                <input
                  type="text"
                  required
                  className="w-full bg-white/[0.03] border border-white/10 rounded-lg py-2.5 pl-10 pr-3 text-sm text-white outline-none focus:border-primary-gold/50"
                  placeholder={`admin@${ADMIN_EMAIL_DOMAIN}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" size={16} />
                <input
                  type="password"
                  required
                  className="w-full bg-white/[0.03] border border-white/10 rounded-lg py-2.5 pl-10 pr-3 text-sm text-white outline-none focus:border-primary-gold/50"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button disabled={isLoading} className="w-full btn-gold flex items-center justify-center gap-2">
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={14} /></>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 flex justify-center text-[8px] text-white/20 uppercase tracking-wider">
          <Sparkles size={10} className="text-primary-gold/30 mr-2" />
          AR Events Admin · JWT Secured
        </div>
      </motion.div>
    </div>
  );
}
