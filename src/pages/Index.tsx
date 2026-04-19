import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Shield, Zap, MessageSquare, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MadeWithDyad } from "@/components/made-with-dyad";
import Pricing from '@/components/Pricing';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">BookFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-indigo-600">Fitur</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-indigo-600">Harga</a>
            <Link to="/dashboard/galleries" className="text-sm font-medium text-gray-600 hover:text-indigo-600">Photo Pick</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost" className="text-sm font-medium">Masuk</Button>
            </Link>
            <Link to="/auth">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-sm font-medium">Daftar Sekarang</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              Otomasi booking & <span className="text-indigo-600">pemilihan foto.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Platform all-in-one untuk vendor kreatif. Kelola pesanan, buat invoice, dan biarkan klien memilih foto favorit mereka secara mandiri.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/book">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 h-14 px-8 text-lg">
                  Coba Form Booking
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/gallery/login">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-stone-200">
                  <ImageIcon className="mr-2 h-5 w-5 text-stone-500" />
                  Demo Galeri Klien
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Semua yang Anda butuhkan untuk berkembang</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Berhenti membuang waktu untuk admin manual. Biarkan BookFlow yang bekerja.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Booking Pintar', desc: 'Formulir kustom yang menangkap semua detail yang Anda butuhkan.', icon: Calendar },
              { title: 'Photo Pick', desc: 'Klien memilih foto favorit mereka langsung dari galeri web yang cantik.', icon: ImageIcon },
              { title: 'Invoice Otomatis', desc: 'Invoice PDF profesional dibuat dan dikirim dalam sekejap.', icon: Shield },
              { title: 'Notifikasi WA', desc: 'Kirim pesan WhatsApp otomatis ke klien Anda via Fonnte.', icon: MessageSquare },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="bg-indigo-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />

      <footer className="bg-white border-t py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="h-6 w-6 text-indigo-600" />
            <span className="text-xl font-bold">BookFlow</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 BookFlow SaaS. Hak Cipta Dilindungi.</p>
          <MadeWithDyad />
        </div>
      </footer>
    </div>
  );
};

export default Index;