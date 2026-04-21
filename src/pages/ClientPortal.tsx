import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  CheckCircle2, Clock, Camera, Image as ImageIcon, 
  FileText, Download, ArrowRight, MapPin, Calendar, Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const ClientPortal = () => {
  const { id } = useParams();
  
  // Simulasi data project (nantinya diambil dari Supabase berdasarkan ID)
  const project = {
    id: id,
    clientName: 'Arya & Siti',
    eventName: 'Wedding Documentation',
    date: '12 Mei 2024',
    venue: 'Gedung Serbaguna, Ponorogo',
    status: 'selection', // 'confirmed', 'shooting', 'selection', 'editing', 'finished'
    package: 'Wedding Full Day',
    amount: 5500000,
    timeline: [
      { label: 'Booking Dikonfirmasi', status: 'completed', date: '01 Mei' },
      { label: 'Sesi Pemotretan', status: 'completed', date: '12 Mei' },
      { label: 'Pemilihan Foto', status: 'current', date: 'Sekarang' },
      { label: 'Proses Editing', status: 'upcoming', date: '-' },
      { label: 'Selesai & Penyerahan', status: 'upcoming', date: '-' },
    ]
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'current': return <Clock className="h-5 w-5 text-amber-500 animate-pulse" />;
      default: return <div className="h-2 w-2 rounded-full bg-stone-300 ml-1.5 mr-1.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-stone-900 font-light">
      {/* Header Premium */}
      <header className="bg-white border-b border-stone-100 py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-stone-900 p-2 rounded-lg">
              <span className="text-white font-black text-xl">RM</span>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-[0.2em] uppercase">Client Portal</h1>
              <p className="text-[10px] text-stone-400 uppercase tracking-widest">Rupamakna Creative Studio</p>
            </div>
          </div>
          <Badge variant="outline" className="rounded-full px-4 py-1 border-stone-200 text-stone-600 font-medium">
            Project ID: {id}
          </Badge>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 md:p-12 space-y-12">
        {/* Welcome Section */}
        <section className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-stone-900">
            Halo, {project.clientName.split(' ')[0]}!
          </h2>
          <p className="text-stone-500 max-w-md mx-auto leading-relaxed">
            Terima kasih telah mempercayakan momen berharga Anda kepada kami. Pantau progres project Anda di sini.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Timeline Section */}
          <Card className="md:col-span-2 border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b border-stone-50 bg-stone-50/50">
              <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <Zap className="h-4 w-4 text-stone-900" /> Progres Project
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-8">
                {project.timeline.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 relative">
                    {i !== project.timeline.length - 1 && (
                      <div className="absolute left-[10px] top-6 w-[1px] h-10 bg-stone-100" />
                    )}
                    <div className="mt-0.5 z-10 bg-white">
                      {getStatusIcon(item.status)}
                    </div>
                    <div className="flex-1 flex justify-between items-center">
                      <div>
                        <p className={cn(
                          "text-sm font-bold",
                          item.status === 'upcoming' ? "text-stone-300" : "text-stone-900"
                        )}>{item.label}</p>
                        {item.status === 'current' && (
                          <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mt-1">Sedang Berlangsung</p>
                        )}
                      </div>
                      <span className="text-[10px] text-stone-400 font-medium uppercase">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-stone-900 text-white overflow-hidden group">
              <CardContent className="p-6 space-y-6">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center">
                  <ImageIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Pilih Foto</h3>
                  <p className="text-xs text-stone-400 mt-1">Silakan pilih foto terbaik Anda untuk kami edit.</p>
                </div>
                <Link to={`/gallery/${id}`}>
                  <Button className="w-full bg-white text-stone-900 hover:bg-stone-100 rounded-none font-bold uppercase tracking-widest text-[10px] h-12 mt-4">
                    Buka Galeri <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-stone-400">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Dokumen</span>
                </div>
                <Button variant="outline" className="w-full justify-between border-stone-100 hover:bg-stone-50 text-stone-600 text-xs font-medium h-12">
                  Invoice #{id}
                  <Download className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Project Details */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-stone-100">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
              <Calendar className="h-5 w-5 text-stone-600" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400 mb-1">Tanggal Event</p>
              <p className="font-bold text-stone-900">{project.date}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
              <MapPin className="h-5 w-5 text-stone-600" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400 mb-1">Lokasi Venue</p>
              <p className="font-bold text-stone-900">{project.venue}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 text-center border-t border-stone-100 mt-20">
        <p className="text-[10px] text-stone-300 uppercase tracking-[0.5em]">© 2024 RUPAMAKNA CREATIVE STUDIO</p>
      </footer>
    </div>
  );
};

export default ClientPortal;