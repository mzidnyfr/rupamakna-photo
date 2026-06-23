import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  ArrowRight, 
  Camera, 
  GraduationCap, 
  Star, 
  HelpCircle, 
  Quote, 
  Image as ImageIcon // Dijadikan fallback icon default
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { VENDORS } from '@/data/vendors';
import PortfolioGrid from '@/components/PortfolioGrid';
import logoRm from '@/assets/logo_rm_capture.png';
import philosophyBg from '@/assets/philosophy_bg.png';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Index = () => {
  // Mendaftarkan tipe data Record dengan fallback yang jelas
  const vendorIcons: Record<string, React.ComponentType<any>> = {
    'rm-capture': Camera,
    'rupamakna': GraduationCap,
  };

  const testimonials = [
    { name: 'Sarah Jenkins', role: 'Wedding Client', text: 'Proses bookingnya sangat mudah dan profesional. Hasil fotonya benar-benar menangkap emosi kami hari itu.' },
    { name: 'Michael Chen', role: 'Portrait Client', text: 'Sistem Photo Pick-nya sangat membantu saya memilih foto dari rumah. Sangat efisien!' },
    { name: 'Emma Wilson', role: 'Corporate Client', text: 'Invoice otomatis dan pengingat WA sangat membantu koordinasi tim kami. Highly recommended!' },
  ];

  // Fungsi utilitas untuk kelancaran scroll internal ke ID section
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-stone-900 selection:text-white scroll-smooth">
      <Helmet>
        <title>Rupamakna Creative | Jasa Fotografi & Videografi Ponorogo</title>
        <meta name="description" content="Sistem booking online resmi Rupamakna Creative. Abadikan momen Wedding, Graduation, dan Portrait Anda dengan kualitas terbaik di Ponorogo." />
        <meta property="og:title" content="Rupamakna Creative - Timelessly Captured" />
        <meta property="og:description" content="Layanan fotografi dan videografi profesional untuk berbagai kebutuhan momen berharga Anda." />
      </Helmet>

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
            {/* Mengarahkan tombol hubungi kami langsung ke kontak footer atau eksternal WA */}
            <a href="#contact" onClick={(e) => handleScroll(e, 'contact')}>
              <Button className="bg-stone-900 text-white rounded-none px-8 hidden md:flex uppercase tracking-widest text-[10px] font-bold h-10 hover:bg-stone-800 transition-colors">
                Hubungi Kami
              </Button>
            </a>
          </div>
        </div>
      </nav>

      <main>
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
              <a href="#services" onClick={(e) => handleScroll(e, 'services')}>
                <Button size="lg" className="bg-stone-900 text-white rounded-none px-12 h-16 text-sm font-bold uppercase tracking-widest group">
                  Mulai Reservasi <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </a>
              <a href="#portfolio" onClick={(e) => handleScroll(e, 'portfolio')}>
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
            <img 
              src={philosophyBg} 
              alt="Filosofi Rupamakna Creative" 
              className="w-full h-full object-cover grayscale" 
              loading="lazy"
              decoding="async"
            />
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

        {/* Portfolio Section */}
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

        {/* Testimonials Section */}
        <section className="py-32 bg-stone-50 border-y">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-20">
              <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.4em] mb-4">Testimonials</p>
              <h2 className="text-5xl font-black text-stone-900 tracking-tighter uppercase">Apa Kata Mereka</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <Card key={i} className="p-8 border-none shadow-sm bg-white rounded-none">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => <Star key={idx} className="h-4 w-4 fill-stone-900 text-stone-900" />)}
                  </div>
                  <p className="text-stone-600 italic font-light leading-relaxed mb-8">"{t.text}"</p>
                  <div>
                    <p className="font-bold text-sm uppercase tracking-widest">{t.name}</p>
                    <p className="text-[10px] text-stone-400 uppercase tracking-widest mt-1">{t.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-black text-stone-900 tracking-tighter uppercase">Layanan Kami</h2>
              <div className="h-1 w-20 bg-stone-900 mx-auto mt-6"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {Object.entries(VENDORS).map(([id, vendor]) => {
                // Perbaikan fatal: gunakan Fallback Icon (ImageIcon) jika ID tidak terdaftar
                const Icon = vendorIcons[id] || ImageIcon;
                return (
                  <Link key={id} to={`/book/${id}`} className="group">
                    <div className="h-full bg-stone-50 p-12 rounded-none border border-transparent hover:border-stone-900 hover:bg-white hover:shadow-2xl transition-all duration-700 flex flex-col relative overflow-hidden">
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

        {/* FAQ Section */}
        <section className="py-32 bg-stone-50 border-t">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-16">
              <HelpCircle className="h-12 w-12 text-stone-300 mx-auto mb-6" />
              <h2 className="text-4xl font-black text-stone-900 tracking-tighter uppercase">Pertanyaan Umum</h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-stone-200">
                <AccordionTrigger className="text-sm font-bold uppercase tracking-widest hover:no-underline">Berapa lama proses editing foto?</AccordionTrigger>
                <AccordionContent className="text-stone-500 font-light leading-relaxed">
                  Proses editing standar memakan waktu 7-14 hari kerja tergantung pada paket yang dipilih. Untuk paket Wedding, bisa memakan waktu hingga 21 hari kerja.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-stone-200">
                <AccordionTrigger className="text-sm font-bold uppercase tracking-widest hover:no-underline">Apakah saya mendapatkan semua file mentah?</AccordionTrigger>
                <AccordionContent className="text-stone-500 font-light leading-relaxed">
                  Ya, kami memberikan semua file foto (un-edited) melalui Google Drive, namun kami sangat menyarankan untuk menggunakan file yang sudah diedit untuk hasil terbaik.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-stone-200">
                <AccordionTrigger className="text-sm font-bold uppercase tracking-widest hover:no-underline">Bagaimana sistem pembayarannya?</AccordionTrigger>
                <AccordionContent className="text-stone-500 font-light leading-relaxed">
                  Pembayaran dilakukan dalam dua tahap: DP 30% saat booking untuk mengamankan jadwal, dan pelunasan 70% dilakukan pada hari H setelah sesi foto selesai.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-stone-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
            <div className="space-y-8">
              <img src={logoRm} alt="RM Capture Logo" className="h-16 w-auto" loading="lazy" />
              <p className="text-stone-400 font-light leading-relaxed text-sm">
                Jl. Indragiri, RT 01 / RW 01, Dukuh Masaran, Desa Nambak, Kec. Bungkal, Kab. Ponorogo, Jawa Timur.
              </p>
            </div>
            <div className="space-y-8">
              <h4 className="font-bold uppercase tracking-[0.3em] text-[10px] text-stone-500">Kontak</h4>
              <ul className="space-y-4 text-stone-200 font-light text-sm">
                <li><a href="https://wa.me/6285235111741" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">0852-3511-1741</a></li>
                <li><a href="mailto:hello@rupamakna.cr" className="hover:text-white transition-colors">hello@rupamakna.cr</a></li>
              </ul>
            </div>
            <div className="space-y-8">
              <h4 className="font-bold uppercase tracking-[0.3em] text-[10px] text-stone-500">Social Media</h4>
              <ul className="space-y-4 text-stone-200 font-light text-sm">
                <li><a href="https://instagram.com/rupamakna" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram: @rupamakna</a></li>
                <li><a href="https://instagram.com/rm.capture" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram: @rm.capture</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-stone-800 text-center">
            {/* Dinamisasi tahun saat ini */}
            <p className="text-stone-600 text-[9px] uppercase tracking-[0.6em]">© {new Date().getFullYear()} RUPAMAKNA CREATIVE STUDIO — Timelessly Captured</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;