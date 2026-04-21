import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, GraduationCap, Image as ImageIcon, Video, Instagram, Globe, CreditCard, Zap, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VENDORS } from '@/data/vendors';

const Index = () => {
  const vendorIcons: Record<string, any> = {
    'rm-capture': Camera,
    'rupamakna': GraduationCap,
  };

  const steps = [
    { title: 'Pilih Layanan', desc: 'Pilih paket foto yang sesuai dengan kebutuhan momen Anda.', icon: ImageIcon },
    { title: 'Isi Data & Bayar DP', desc: 'Lengkapi detail acara dan amankan jadwal dengan transfer DP 30%.', icon: CreditCard },
    { title: 'Otomasi Berjalan', desc: 'Sistem akan otomatis mencatat di kalender, membuat invoice, dan mengirim WA.', icon: Zap },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-stone-900 p-2 rounded-lg">
              <span className="text-white font-black text-xl tracking-tighter">RM</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight leading-none">RUPAMAKNA</span>
              <span className="text-[10px] font-medium tracking-[0.3em] text-stone-500 uppercase">Creative Studio</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" className="text-sm font-medium text-stone-600">Admin Portal</Button>
            </Link>
            <Button className="bg-stone-900 text-white rounded-full px-6 hidden md:flex">Hubungi Kami</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <Badge className="mb-6 bg-stone-100 text-stone-900 hover:bg-stone-100 border-none px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
            Official Booking System
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black text-stone-900 tracking-tighter mb-8 leading-[0.9]">
            WE CAPTURE <br />
            <span className="text-stone-400 italic font-light">YOUR MEANING.</span>
          </h1>
          <p className="text-xl text-stone-500 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Sistem reservasi mandiri untuk layanan fotografi dan videografi profesional Rupamakna Creative. Pilih layanan dan amankan jadwal Anda secara otomatis.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#services">
              <Button size="lg" className="bg-stone-900 text-white rounded-full px-10 h-14 text-lg font-bold group">
                Lihat Layanan <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg font-medium border-stone-200">
              Portfolio Kami
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 border-y bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 bg-stone-50 rounded-2xl flex items-center justify-center text-stone-900 border border-stone-100">
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold text-stone-900 tracking-tight">Layanan Kami</h2>
              <p className="text-stone-500 mt-2">Pilih kategori layanan yang sesuai dengan kebutuhan Anda.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(VENDORS).map(([id, vendor]) => {
              const Icon = vendorIcons[id];
              return (
                <Link key={id} to={`/book/${id}`} className="group">
                  <div className="h-full bg-white p-10 rounded-[2.5rem] border border-stone-100 hover:border-stone-900 hover:shadow-2xl hover:shadow-stone-200 transition-all duration-500 text-left flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                      <Icon className="h-40 w-40" />
                    </div>
                    
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-stone-900 text-white group-hover:scale-110 transition-transform duration-500">
                      <Icon className="h-8 w-8" />
                    </div>
                    
                    <h3 className="text-3xl font-bold text-stone-900 mb-2">{vendor.name}</h3>
                    <p className="text-xs font-black text-stone-400 uppercase tracking-[0.3em] mb-6">{vendor.category}</p>
                    
                    <p className="text-stone-500 text-lg font-light leading-relaxed mb-10 flex-1 max-w-md">
                      {vendor.description}
                    </p>
                    
                    <div className="flex items-center text-sm font-black text-stone-900 uppercase tracking-widest group-hover:gap-4 transition-all">
                      Booking Sekarang <ArrowRight className="ml-2 h-5 w-5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-stone-900 p-2 rounded-lg">
                  <span className="text-white font-black text-xl tracking-tighter">RM</span>
                </div>
                <span className="text-xl font-bold tracking-tight">RUPAMAKNA</span>
              </div>
              <p className="text-stone-500 font-light leading-relaxed">
                Jl. Indragiri, RT 01 / RW 01, Dukuh Masaran, Desa Nambak, Kec. Bungkal, Kab. Ponorogo, Jawa Timur.
              </p>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold uppercase tracking-widest text-xs text-stone-400">Kontak</h4>
              <ul className="space-y-4 text-stone-900 font-medium">
                <li>0852-3511-1741</li>
                <li>hello@rupamakna.cr</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold uppercase tracking-widest text-xs text-stone-400">Social Media</h4>
              <ul className="space-y-4 text-stone-900 font-medium">
                <li>Instagram: @rupamakna</li>
                <li>Instagram: @rm.capture</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-stone-100 text-center">
            <p className="text-stone-400 text-xs uppercase tracking-[0.5em]">© 2024 RUPAMAKNA CREATIVE STUDIO</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const Badge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <span className={`inline-block ${className}`}>
    {children}
  </span>
);

export default Index;