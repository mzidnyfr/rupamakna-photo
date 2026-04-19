import React, { useState } from 'react';
import { ArrowLeft, Download, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PhotoCard from '@/components/PhotoPick/PhotoCard';
import { showSuccess } from '@/utils/toast';
import { Link } from 'react-router-dom';

const ClientGallery = () => {
  const [photos, setPhotos] = useState([
    { id: '1', filename: 'IMG_001.jpg', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', isSelected: false, note: '' },
    { id: '2', filename: 'IMG_002.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', isSelected: false, note: '' },
    { id: '3', filename: 'IMG_003.jpg', url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800', isSelected: false, note: '' },
    { id: '4', filename: 'IMG_004.jpg', url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800', isSelected: false, note: '' },
  ]);

  const maxSelection = 30;
  const selectedCount = photos.filter(p => p.isSelected).length;

  const toggleSelect = (id: string) => {
    setPhotos(prev => prev.map(p => 
      p.id === id ? { ...p, isSelected: !p.isSelected } : p
    ));
  };

  const handleNoteChange = (id: string, note: string) => {
    setPhotos(prev => prev.map(p => 
      p.id === id ? { ...p, note } : p
    ));
  };

  const handleExport = () => {
    const selected = photos.filter(p => p.isSelected);
    const data = {
      gallery_id: "GAL-001",
      client: "Arya & Siti",
      selected_files: selected.map(p => ({ filename: p.filename, note: p.note }))
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `selection_${data.gallery_id}.json`;
    a.click();
    showSuccess('Pilihan berhasil diekspor!');
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-stone-200 font-light">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-stone-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="text-stone-500 hover:text-stone-200 transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-lg font-medium tracking-widest uppercase">The Wedding of Arya & Siti</h1>
              <p className="text-[10px] text-stone-500 uppercase tracking-[0.2em]">Status: Menunggu Diproses</p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="text-right hidden md:block">
              <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Terpilih</p>
              <p className="text-sm font-medium">{selectedCount} / {maxSelection}</p>
            </div>
            <Button 
              onClick={handleExport}
              disabled={selectedCount === 0}
              className="bg-stone-100 text-stone-900 hover:bg-stone-200 rounded-none px-8 uppercase tracking-widest text-[11px] h-10"
            >
              Selesaikan Pilihan
            </Button>
          </div>
        </div>
      </header>

      {/* Gallery Grid */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="mb-8 flex items-center gap-2 text-stone-500 bg-stone-900/30 p-4 rounded-sm border border-stone-900">
          <Info className="h-4 w-4" />
          <p className="text-xs">Klik pada foto untuk memilih. Anda dapat memilih maksimal {maxSelection} foto.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {photos.map(photo => (
            <PhotoCard 
              key={photo.id} 
              photo={photo} 
              onSelect={toggleSelect}
              onNoteChange={handleNoteChange}
              disabled={selectedCount >= maxSelection}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default ClientGallery;