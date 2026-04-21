import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, GraduationCap, Image as ImageIcon, Video, Instagram, Globe, CreditCard, Zap, CheckCircle2, Quote, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VENDORS } from '@/data/vendors';
import PortfolioGrid from '@/components/PortfolioGrid';
import logoRm from '@/assets/logo_rm_capture.png';
import philosophyBg from '@/assets/philosophy_bg.png';
import p13 from '@/assets/portfolio/p13.jpg';
import p14 from '@/assets/portfolio/p14.jpg';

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
    <div className="min-h-screen bg-white selection:bg-stone-900 selection:text-white">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoRm} alt="RM Capture Logo" className="h-12 w-auto invert brightness-0" />
            <div className="hidden sm:flex flex-col border-l pl-3 border-stone-200">
              <span className="text-sm font-bold tracking-tight leading-none">RUPAMAKNA</span>
              <span className="text-[8px] font-medium tracking-[0.3em] text-stone-500 uppercase">Creative Studio</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" className="text-xs font-bold uppercase tracking-widest text-stone-500 hover:text-stone-900">Admin Portal</Button>
            </Link>
            <Button className="bg-stone-900 text-white rounded-none px-8 hidden md:flex uppercase tracking-widest text-[10px] font-bold h-10">Hubungi Kami</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block mb-8 bg-stone-100 text-stone-900 px-6 py-1.5 rounded-full text-[10px] font-black tracking-[0.3em] uppercase">
            Official Booking System
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-stone-900 tracking-tighter mb-10 leading-[0.85]">
            EVERY FRAME <br />
            <span className="text-stone-300 italic font-light">A STORY.</span>
          </h1>
          <p className="text-xl text-stone-500 max-w-2xl mx-auto mb-14 font-light leading-relaxed">
            Timelessly Captured. Sistem reservasi mandiri untuk layanan fotografi dan videografi profesional Rupamakna Creative.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#services">
              <Button size="lg" className="bg-stone-900 text-white rounded-none px-12 h-16 text-sm font-bold uppercase tracking-widest group">
                Mulai Reservasi <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </a>
            <a href="#portfolio">
              <Button size="lg" variant="outline" className="rounded-none px-12 h-16 text-sm font-bold uppercase tracking-widest border-stone-200 hover:bg-stone-50">
                View Portfolio
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={philosophyBg} alt="Philosophy Background" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Quote className="h-12 w-12 text-stone-500 mb-10 opacity-50" />
          <div className="space-y-8 text-xl md:text-2xl font-light leading-relaxed tracking-wide italic text-stone-200">
            <p>
              "Di balik setiap rana yang terbuka, ada satu cerita yang berbisik. Kami percaya bahwa fotografi bukan sekadar menangkap visual, melainkan mengabadikan getaran emosi yang seringkali luput dari pandangan mata."
            </p>
            <p>
              "Kami hadir bukan hanya untuk mendokumentasikan apa yang terlihat, tapi untuk menyimpan bagaimana rasanya hari itu untuk kamu miliki selamanya."
            </p>
            <p>
              "Selamat datang di babak pertama perjalanan kita. Duduklah sejenak. mari menterjemahkan setiap rasa. Karena setiap bingkai adalah rumah bagi sebuah cerita, dan kami di sini untuk menjaganya agar tidak lekang oleh masa."
            </p>
          </div>
          <div className="mt-16 pt-8 border-t border-stone-800">
            <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-stone-500">Our Philosophy — Rupamakna Creative</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section (New) */}
      <section id="portfolio" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.4em] mb-4">Selected Works</p>
              <h2 className="text-5xl font-black text-stone-900 tracking-tighter uppercase">Portfolio</h2>
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest">Wedding</Button>
              <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Graduation</Button>
              <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Studio</Button>
            </div>
          </div>
          <PortfolioGrid />
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-32 bg-stone-50 border-y">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-stone-900 tracking-tighter uppercase">Layanan Kami</h2>
            <div className="h-1 w-20 bg-stone-900 mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {Object.entries(VENDORS).map(([id, vendor]) => {
              const Icon = vendorIcons[id];
              return (
                <Link key={id} to={`/book/${id}`} className="group">
                  <div className="h-full bg-white p-12 rounded-none border border-transparent hover:border-stone-900 hover:shadow-2xl transition-all duration-700 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                      <Icon className="h-48 w-48" />
                    </div>
                    
                    <div className="w-14 h-14 rounded-none flex items-center justify-center mb-10 bg-stone-900 text-white group-hover:rotate-12 transition-transform duration-500">
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    <h3 className="text-4xl font-black text-stone-900 mb-3 tracking-tighter uppercase">{vendor.name}</h3>
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.4em] mb-8">{vendor.category}</p>
                    
                    <p className="text-stone-500 text-lg font-light leading-relaxed mb-12 flex-1 max-w-md">
                      {vendor.description}
                    </p>
                    
                    <div className="flex items-center text-[10px] font-black text-stone-900 uppercase tracking-[0.3em] group-hover:translate-x-4 transition-transform">
                      Booking Sekarang <ArrowRight className="ml-3 h-4 w-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Price Guide Section */}
      <section id="price-guide" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.4em] mb-4">Investment</p>
              <h2 className="text-5xl font-black text-stone-900 tracking-tighter uppercase">Price Guide</h2>
            </div>
            <Button variant="outline" className="rounded-none border-stone-900 text-stone-900 uppercase tracking-widest text-[10px] font-bold h-12 px-8">
              <FileText className="mr-2 h-4 w-4" /> Download Full Catalog
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative aspect-[4/5] overflow-hidden bg-stone-200">
              <img 
                src={p13} 
                alt="Wedding Price Guide" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-8 text-center">
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Wedding Story</h3>
                <p className="text-sm font-light tracking-widest uppercase mb-8">Mulai dari Rp 1.950.000</p>
                <Link to="/book/rm-capture">
                  <Button className="bg-white text-stone-900 rounded-none uppercase tracking-widest text-[10px] font-bold px-8">Lihat Paket</Button>
                </Link>
              </div>
            </div>
            <div className="group relative aspect-[4/5] overflow-hidden bg-stone-200">
              <img 
                src={p14} 
                alt="Graduation Price Guide" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-8 text-center">
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Creative Studio</h3>
                <p className="text-sm font-light tracking-widest uppercase mb-8">Mulai dari Rp 250.000</p>
                <Link to="/book/rupamakna">
                  <Button className="bg-white text-stone-900 rounded-none uppercase tracking-widest text-[10px] font-bold px-8">Lihat Paket</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-stone-50 border-t">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-6">
                <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center text-stone-900 shadow-sm border border-stone-100">
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold uppercase tracking-widest">{step.title}</h3>
                  <p className="text-stone-500 text-sm font-light leading-relaxed px-4">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
            <div className="space-y-8">
              <img src={logoRm} alt="RM Capture Logo" className="h-16 w-auto" />
              <p className="text-stone-400 font-light leading-relaxed text-sm">
                Jl. Indragiri, RT 01 / RW 01, Dukuh Masaran, Desa Nambak, Kec. Bungkal, Kab. Ponorogo, Jawa Timur.
              </p>
            </div>
            <div className="space-y-8">
              <h4 className="font-bold uppercase tracking-[0.3em] text-[10px] text-stone-500">Kontak</h4>
              <ul className="space-y-4 text-stone-200 font-light text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">0852-3511-1741</li>
                <li className="hover:text-white transition-colors cursor-pointer">hello@rupamakna.cr</li>
              </ul>
            </div>
            <div className="space-y-8">
              <h4 className="font-bold uppercase tracking-[0.3em] text-[10px] text-stone-500">Social Media</h4>
              <ul className="space-y-4 text-stone-200 font-light text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">Instagram: @rupamakna</li>
                <li className="hover:text-white transition-colors cursor-pointer">Instagram: @rm.capture</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-stone-800 text-center">
            <p className="text-stone-600 text-[9px] uppercase tracking-[0.6em]">© 2024 RUPAMAKNA CREATIVE STUDIO — Timelessly Captured</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;