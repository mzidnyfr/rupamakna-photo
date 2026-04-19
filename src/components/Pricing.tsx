import React from 'react';
import { Check, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const tiers = [
  {
    name: 'Starter',
    price: '0',
    description: 'Cocok untuk Anda yang baru memulai.',
    features: [
      'Hingga 5 booking/bulan',
      'Formulir Booking Standar',
      'Dashboard Dasar',
      'Notifikasi Email',
    ],
    buttonText: 'Mulai Gratis',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '29',
    description: 'Semua yang Anda butuhkan untuk otomasi alur kerja.',
    features: [
      'Booking Tak Terbatas',
      'Sinkronisasi Google Calendar',
      'Invoice PDF Otomatis',
      'Analitik Lanjutan',
      'Dukungan Email Prioritas',
    ],
    buttonText: 'Coba Gratis',
    highlight: true,
  },
  {
    name: 'Business',
    price: '79',
    description: 'Untuk agensi dan vendor dengan volume tinggi.',
    features: [
      'Semua fitur paket Pro',
      'Otomasi WhatsApp (Fonnte)',
      'Branding Kustom',
      'Manajemen Tim (3 kursi)',
      'Dukungan Prioritas 24/7',
    ],
    buttonText: 'Hubungi Sales',
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
            Harga simpel dan transparan
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pilih paket yang paling sesuai untuk bisnis kreatif Anda. Tanpa biaya tersembunyi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={cn(
                "relative p-8 rounded-3xl border transition-all duration-300 hover:shadow-xl",
                tier.highlight 
                  ? "border-indigo-600 shadow-lg scale-105 z-10 bg-white" 
                  : "border-gray-200 bg-gray-50/50"
              )}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
                  Paling Populer
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">${tier.price}</span>
                  <span className="text-gray-500">/bulan</span>
                </div>
                <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                  {tier.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="mt-1 bg-indigo-100 rounded-full p-0.5">
                      <Check className="h-3 w-3 text-indigo-600" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                className={cn(
                  "w-full h-12 rounded-xl font-bold transition-all",
                  tier.highlight 
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200" 
                    : "bg-white border-2 border-gray-200 text-gray-900 hover:bg-gray-50"
                )}
              >
                {tier.buttonText}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-700 text-sm font-medium">
            <Zap className="h-4 w-4" />
            <span>Butuh paket kustom? <button className="underline font-bold">Hubungi kami</button></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;