import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight, Camera, GraduationCap, Image as ImageIcon, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MadeWithDyad } from "@/components/made-with-dyad";
import { VENDORS } from '@/data/vendors';
import Pricing from '@/components/Pricing';

const Index = () => {
  const vendorIcons: Record<string, any> = {
    'rm-capture': Camera,
    'rupamakna': GraduationCap,
    'arutala': ImageIcon,
    'sehari-selamanya': Video,
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">BookFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" className="text-sm font-medium">Vendor Login</Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight mb-6">
            Pilih Vendor & <span className="text-indigo-600">Booking Sekarang.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Sistem reservasi otomatis untuk layanan kreatif terbaik. Cepat, mudah, dan terintegrasi.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(VENDORS).map(([id, vendor]) => {
              const Icon = vendorIcons[id];
              return (
                <Link key={id} to={`/book/${id}`} className="group">
                  <div className="h-full bg-white p-8 rounded-3xl border-2 border-gray-100 hover:border-indigo-600 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-300 text-left flex flex-col">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${vendor.color}-50 group-hover:scale-110 transition-transform`}>
                      <Icon className={`h-7 w-7 text-${vendor.color}-600`} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{vendor.name}</h3>
                    <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-4">{vendor.category}</p>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                      {vendor.description}
                    </p>
                    <div className="flex items-center text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      Pesan Sekarang <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Pricing />

      <footer className="bg-gray-50 border-t py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">© 2024 BookFlow Automation System.</p>
          <MadeWithDyad />
        </div>
      </footer>
    </div>
  );
};

export default Index;