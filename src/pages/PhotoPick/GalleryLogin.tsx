import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ArrowRight, Lock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { showSuccess, showError } from '@/utils/toast';

const GalleryLogin = () => {
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.toUpperCase() === 'ARYA2024') {
      showSuccess('Akses diberikan. Selamat datang.');
      navigate('/gallery/GAL-001');
    } else {
      showError('Kode akses tidak valid.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-4">
      <div className="max-w-sm w-full space-y-12 text-center">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full border border-stone-800 mb-4">
            <Camera className="h-6 w-6 text-stone-500" />
          </div>
          <h1 className="text-2xl font-light tracking-[0.3em] text-stone-100 uppercase">Client Gallery</h1>
          <p className="text-stone-500 text-sm font-light">Masukkan kode akses unik Anda untuk melihat koleksi foto.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <Lock className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-700" />
            <input 
              type="text" 
              placeholder="KODE AKSES"
              className="w-full bg-transparent border-b border-stone-800 py-4 pl-8 text-center tracking-[0.5em] text-stone-100 focus:border-stone-400 focus:ring-0 transition-colors uppercase placeholder:text-stone-800"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
            />
          </div>
          <Button 
            type="submit" 
            className="w-full bg-stone-100 text-stone-900 hover:bg-stone-200 rounded-none h-12 uppercase tracking-widest text-xs"
          >
            Buka Galeri
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        <div className="pt-12">
          <p className="text-[10px] text-stone-700 uppercase tracking-widest">© 2024 BookFlow Studio</p>
        </div>
      </div>
    </div>
  );
};

export default GalleryLogin;