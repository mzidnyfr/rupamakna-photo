import React, { useState, useEffect } from 'react';
import { ArrowLeft, Info, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PhotoCard from '@/components/PhotoPick/PhotoCard';
import PhotoLightbox from '@/components/PhotoPick/PhotoLightbox';
import { showSuccess, showError } from '@/utils/toast';
import { Link, useParams } from 'react-router-dom';
import { photoPickService } from '@/services/photoPickService';

const ClientGallery = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState<any[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    // Simulasi fetch data (nantinya pakai photoPickService.getGallery)
    setTimeout(() => {
      setPhotos([
        { id: '1', filename: 'IMG_001.jpg', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', isSelected: false, note: '' },
        { id: '2', filename: 'IMG_002.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', isSelected: false, note: '' },
        { id: '3', filename: 'IMG_003.jpg', url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800', isSelected: false, note: '' },
        { id: '4', filename: 'IMG_004.jpg', url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800', isSelected: false, note: '' },
      ]);
      setLoading(false);
    }, 1000);
  }, [id]);

  const maxSelection = 30;
  const selectedCount = photos.filter(p => p.isSelected).length;

  const toggleSelect = (photoId: string) => {
    if (selectedCount >= maxSelection && !photos.find(p => p.id === photoId)?.isSelected) {
      showError(`Maksimal pemilihan adalah ${maxSelection} foto.`);
      return;
    }
    setPhotos(prev => prev.map(p => 
      p.id === photoId ? { ...p, isSelected: !p.isSelected } : p
    ));
  };

  const handleNoteChange = (photoId: string, note: string) => {
    setPhotos(prev => prev.map(p => 
      p.id === photoId ? { ...p, note } : p
    ));
  };

  const handleFinish = async () => {
    try {
      // await photoPickService.saveSelections(id!, photos);
      showSuccess('Pilihan Anda telah disimpan dan dikirim ke studio.');
    } catch (err) {
      showError('Gagal menyimpan pilihan.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-stone-700 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-stone-200 font-light">
      <header className="sticky top-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-stone-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/gallery/login" className="text-stone-500 hover:text-stone-200 transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-lg font-medium tracking-widest uppercase">The Wedding of Arya & Siti</h1>
              <p className="text-[10px] text-stone-500 uppercase tracking-[0.2em]">Status: Menunggu Pilihan</p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="text-right hidden md:block">
              <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Terpilih</p>
              <p className="text-sm font-medium">{selectedCount} / {maxSelection}</p>
            </div>
            <Button 
              onClick={handleFinish}
              disabled={selectedCount === 0}
              className="bg-stone-100 text-stone-900 hover:bg-stone-200 rounded-none px-8 uppercase tracking-widest text-[11px] h-10"
            >
              Selesaikan Pilihan
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="mb-8 flex items-center gap-2 text-stone-500 bg-stone-900/30 p-4 rounded-sm border border-stone-900">
          <Info className="h-4 w-4" />
          <p className="text-xs">Klik pada foto untuk memilih. Klik dua kali atau gunakan tombol pratinjau untuk melihat layar penuh.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {photos.map((photo, index) => (
            <div key={photo.id} onDoubleClick={() => setLightboxIndex(index)}>
              <PhotoCard 
                photo={photo} 
                onSelect={toggleSelect}
                onNoteChange={handleNoteChange}
                disabled={selectedCount >= maxSelection}
              />
            </div>
          ))}
        </div>
      </main>

      {lightboxIndex !== null && (
        <PhotoLightbox 
          photo={photos[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)}
          onSelect={toggleSelect}
        />
      )}
    </div>
  );
};

export default ClientGallery;