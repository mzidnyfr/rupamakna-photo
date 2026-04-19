import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Download, Eye, CheckCircle2, Clock, FileJson } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { showSuccess } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';

const AdminGalleryDetail = () => {
  const { id } = useParams();
  const [status, setStatus] = useState('pending');
  const [metadataInput, setMetadataInput] = useState('');
  
  // Mock data untuk foto yang sudah ada
  const [photos, setPhotos] = useState([
    { id: '1', filename: 'IMG_001.jpg', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', isSelected: true, note: 'Tolong edit lebih warm' },
    { id: '2', filename: 'IMG_002.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', isSelected: false, note: '' },
  ]);

  const handleUploadMetadata = () => {
    try {
      const newData = JSON.parse(metadataInput);
      // Validasi sederhana
      if (Array.isArray(newData)) {
        showSuccess(`${newData.length} foto berhasil ditambahkan ke metadata.`);
        setMetadataInput('');
      }
    } catch (e) {
      alert('Format JSON tidak valid. Pastikan formatnya adalah Array of Objects.');
    }
  };

  const handleExportSelection = () => {
    const selected = photos.filter(p => p.isSelected);
    const data = {
      gallery_id: id,
      export_date: new Date().toISOString(),
      selected_files: selected.map(p => ({ filename: p.filename, note: p.note }))
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FINAL_SELECTION_${id}.json`;
    a.click();
    showSuccess('File seleksi berhasil diekspor untuk workflow lokal.');
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <Link to="/dashboard/galleries" className="text-gray-400 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-3xl font-bold">Arya & Siti - Wedding</h1>
          <Badge className="ml-auto bg-amber-100 text-amber-700 border-amber-200">
            {status === 'pending' ? 'Menunggu Pilihan' : 'Proses'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload Section */}
          <Card className="lg:col-span-1 border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Upload className="h-5 w-5 text-indigo-600" />
                Upload Metadata
              </CardTitle>
              <CardDescription>Tempel JSON metadata foto (Filename & URL) di sini.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea 
                placeholder='[{"filename": "IMG_001.jpg", "url": "..."}]'
                className="font-mono text-xs h-64 bg-gray-50"
                value={metadataInput}
                onChange={(e) => setMetadataInput(e.target.value)}
              />
              <Button onClick={handleUploadMetadata} className="w-full bg-stone-900">
                Proses Metadata
              </Button>
            </CardContent>
          </Card>

          {/* Selection Results */}
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Hasil Pilihan Klien</CardTitle>
                <CardDescription>
                  {photos.filter(p => p.isSelected).length} foto telah dipilih oleh klien.
                </CardDescription>
              </div>
              <Button variant="outline" onClick={handleExportSelection} disabled={photos.filter(p => p.isSelected).length === 0}>
                <FileJson className="mr-2 h-4 w-4" />
                Ekspor JSON
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {photos.filter(p => p.isSelected).map((photo) => (
                  <div key={photo.id} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50/50">
                    <div className="flex items-center gap-3">
                      <img src={photo.url} className="h-12 w-12 object-cover rounded" alt="" />
                      <div>
                        <p className="text-sm font-medium">{photo.filename}</p>
                        {photo.note && <p className="text-xs text-indigo-600 italic">"{photo.note}"</p>}
                      </div>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  </div>
                ))}
                {photos.filter(p => p.isSelected).length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <Clock className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p>Klien belum melakukan pemilihan.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleryDetail;