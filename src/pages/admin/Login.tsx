import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, User, ArrowRight, ShieldAlert, Sparkles, Fingerprint } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { auth, db, doc, getDoc } from '@/src/services/firebase';


export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const checkAdminStatus = async (uid: string) => {
    const adminDoc = await getDoc(doc(db, 'admins', uid));
    const email = auth.currentUser?.email;
    if (adminDoc.exists() || email === 'videshvj@gmail.com') {
      navigate('/admin');
    } else {
      await signOut(auth);
      setError('Your account does not have administrative privileges.');
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await checkAdminStatus(result.user.uid);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Google authentication failed.');
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    let loginEmail = email.trim();
    if (!loginEmail.includes('@')) {
      loginEmail = `${loginEmail}@arevents.vip`;
    }

    try {
      const result = await signInWithEmailAndPassword(auth, loginEmail, password);
      await checkAdminStatus(result.user.uid);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Invalid credentials or authentication error. Please verify username and password.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-mesh px-6 relative overflow-hidden">
      {/* Absolute Security Ornaments */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-gold/5 blur-[150px] -z-10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-primary-gold/5 blur-[150px] -z-10 rounded-full -translate-x-1/2 translate-y-1/2"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="text-center mb-20">
           <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.5, duration: 1 }}
             className="w-32 h-32 bg-zinc-900 border border-primary-gold/20 rounded-[2.5rem] flex items-center justify-center mx-auto mb-12 shadow-[0_0_50px_rgba(212,175,55,0.1)] relative group"
           >
              <div className="absolute inset-0 bg-primary-gold/10 rounded-[2.5rem] animate-pulse"></div>
              <Fingerprint className="text-primary-gold group-hover:scale-110 transition-transform duration-700" size={48} />
           </motion.div>
           <span className="text-primary-gold uppercase tracking-[1em] text-[10px] font-bold mb-8 block font-display italic">Secure Portal</span>
           <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 italic italic leading-none">Command <br /><span className="gold-gradient font-display italic italic uppercase">Center</span></h1>
           <p className="text-white/20 text-[10px] uppercase tracking-[0.5em] font-bold mt-8 italic">Restricted Access | Absolute Mandate Security</p>
        </div>

        <div className="luxury-card p-12 md:p-20 relative overflow-hidden border border-white/5 bg-zinc-900/40 backdrop-blur-3xl rounded-[3.5rem] group">
          <div className="absolute -top-[100%] -right-[100%] w-[200%] h-[200%] bg-primary-gold/[0.02] -rotate-12 transition-all duration-[3s] group-hover:rotate-0"></div>
          
          <form onSubmit={handleLogin} className="space-y-10 relative z-10">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="p-6 bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] flex items-center gap-4 rounded-2xl uppercase tracking-widest font-bold font-serif"
                >
                   <ShieldAlert size={18} />
                   {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.5em] text-white/30 font-bold ml-2">Executive ID / Username</label>
              <div className="relative group/input">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-primary-gold transition-colors duration-500" size={20} />
                <input 
                  type="text" 
                  required
                  className="w-full bg-white/[0.02] border border-white/10 rounded-2xl py-6 pl-16 pr-8 text-xl font-serif text-white outline-none focus:border-[#D4AF37]/40 transition-all placeholder:text-white/10"
                  placeholder="arevents"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.5em] text-white/30 font-bold ml-2">Access Cipher</label>
              <div className="relative group/input">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-primary-gold transition-colors duration-500" size={20} />
                <input 
                  type="password" 
                  required
                  className="w-full bg-white/[0.02] border border-white/10 rounded-2xl py-6 pl-16 pr-8 text-xl font-serif text-white outline-none focus:border-primary-gold/40 transition-all placeholder:text-white/5"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              disabled={isLoading}
              className="w-full btn-gold !py-6 !rounded-2xl flex items-center justify-center gap-6 group/btn shadow-[0_20px_50px_rgba(212,175,55,0.2)]"
            >
              {isLoading ? (
                 <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                 <span className="flex items-center gap-4 text-xs tracking-[0.4em] font-bold uppercase">
                    Initialize Protocol <ArrowRight size={20} className="group-hover/btn:translate-x-3 transition-transform duration-700" />
                 </span>
              )}
            </button>

            <div className="relative py-10">
               <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
               <div className="relative flex justify-center text-[9px] uppercase tracking-[0.6em]"><span className="bg-zinc-900 px-6 text-white/10 font-bold">Secured Biometric Proxy</span></div>
            </div>

            <button 
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] hover:border-primary-gold/20 py-6 flex items-center justify-center gap-6 rounded-2xl text-xs uppercase tracking-[0.4em] font-bold transition-all duration-700 text-white/40 hover:text-white"
            >
               <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6 opacity-60 group-hover:opacity-100" alt="Google" />
               Identity Verification
            </button>
          </form>
        </div>

        <div className="mt-20 flex flex-col items-center gap-6 text-[9px] text-white/10 uppercase tracking-[0.5em] font-bold">
           <div className="flex items-center gap-4">
              <Sparkles size={12} className="text-primary-gold/20" />
              <span>AR Global Security Protocol v4.0</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
