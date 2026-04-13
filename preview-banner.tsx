"use client";

import React, { useEffect, useState } from 'react';
import { Eye, Rocket, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PreviewBanner() {
  const [config, setConfig] = useState<any>(null);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const check = () => {
      const auth = localStorage.getItem('rasiky_auth');
      const saved = localStorage.getItem('rasiky_site_config');
      if (auth === 'granted') setIsAuth(true);
      if (saved) setConfig(JSON.parse(saved));
    };

    check();
    window.addEventListener('storage', check);
    return () => window.removeEventListener('storage', check);
  }, []);

  if (!isAuth || !config || config.siteStatus === 'Published') return null;

  return (
    <motion.div 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-[200] bg-amber-500 text-white px-6 py-2 flex items-center justify-between shadow-2xl"
    >
       <div className="flex items-center gap-4">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest font-mono">
             Operational Mode: {config.siteStatus} // Local Staging Active
          </span>
       </div>
       <div className="flex items-center gap-8">
          <p className="text-[9px] font-bold opacity-80 italic-not hidden md:block">Front-end changes are in safe preview. Click 'Sync' in Pro Portal to propagate.</p>
          <a href="/admin/settings" className="bg-white text-amber-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-white/90 transition-all flex items-center gap-2">
             <Rocket className="w-3 h-3" /> Go to Portal
          </a>
       </div>
    </motion.div>
  );
}
