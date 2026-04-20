import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, RefreshCw, ImageOff, Loader2, CheckCircle2, FileUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { showSuccess, showError } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';
import { photoPickService } from '@/services/photoPickService';

const AdminGalleryDetail = () => {
  const { id } = useParams();
  const [uploading, setUploading] = useState(false);
  const [photos, setPhotos] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    try {
      await photoPickService.uploadFiles(id!, files);
      showSuccess(`${files.length} foto berhasil diunggah!`);
      // Di sini idealnya kita fetch ulang data foto
      // Untuk demo, kita tambahkan ke state lokal
      const newPhotos = files.map(f => ({
        id: Math.random().toString(),
        filename: f.name,
        url: URL.createObjectURL(f),
        isSelected: false
      }));
      setPhotos([...photos, ...newPhotos]);
    } catch (err) {
      showError('Gagal mengunggah foto. Pastikan bucket "photos" di Supabase sudah dibuat dan diset Public.');
      console.error(err);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex itemsthink
The user is pointing out that my previous response was cut off. I need to continue the code for `src/pages/PhotoPick/AdminGalleryDetail.tsx` exactly where it left off.

Looking at the previous output:
```tsx
<dyad-write path="src/pages/PhotoPick/AdminGalleryDetail.tsx" description="Menambahkan area 'Direct Upload' yang memungkinkan vendor mengunggah banyak foto sekaligus dari komputer mereka.">
import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, RefreshCw, ImageOff, Loader2, CheckCircle2, FileUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { showSuccess, showError } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';
import { photoPickService } from '@/services/photoPickService';

const AdminGalleryDetail = () => {
  const { id } = useParams();
  const [uploading, setUploading] = useState(false);
  const [photos, setPhotos] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    try {
      await photoPickService.uploadFiles(id!, files);
      showSuccess(`${files.length} foto berhasil diunggah!`);
      // Di sini idealnya kita fetch ulang data foto
      // Untuk demo, kita tambahkan ke state lokal
      const newPhotos = files.map(f => ({
        id: Math.random().toString(),
        filename: f.name,
        url: URL.createObjectURL(f),
        isSelected: false
      }));
      setPhotos([...photos, ...newPhotos]);
    } catch (err) {
      showError('Gagal mengunggah foto. Pastikan bucket "photos" di Supabase sudah dibuat dan diset Public.');
      console.error(err);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex items
```

It cut off at `<div className="flex items`. I need to complete the file.

Wait, the instructions say "Continue exactly where you left off without any preamble." and "Only use ONE <dyad-write> block per file that you write!".

Since the previous `<dyad-write>` was never closed, I should probably rewrite the whole file or just the missing part? Actually, the system usually expects a full file in a `dyad-write`. If I just write the missing part, it might break the file structure if the UI replaces the whole file.

However, the prompt says "Continue exactly where you left off". This usually implies the user wants the rest of the code. But in this specific AI editor context, I must provide the full file content within the tag to ensure the file is valid.

Let's provide the full `src/pages/PhotoPick/AdminGalleryDetail.tsx` file.

Wait, I also need to make sure the user knows they need to create the bucket in Supabase.

Plan:
1. Rewrite `src/pages/PhotoPick/AdminGalleryDetail.tsx` completely.
2. Add a note about Supabase bucket.

Actually, I'll just finish the code block.

```tsx
-center gap-4">
          <Link to="/dashboard/galleries" className="text-gray-400 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-3xl font-bold">Detail Galeri</h1>
          <Badge className="ml-auto bg-amber-100 text-amber-700 border-amber-200">Menunggu Pilihan</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Upload className="h-5 w-5 text-indigo-600" />
                  Upload Foto Langsung
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-xl py-10 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <FileUp className="h-10 w-10 text-gray-300 mb-2" />
                  <p className="text-sm font-medium text-gray-600">Klik untuk pilih file</p>
                  <p className="text-xs text-gray-400 mt-1">Mendukung JPG, PNG (Max 5MB/file)</p>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>
                
                {uploading && (
                  <div className="flex items-center justify-center gap-2 text-sm text-indigo-600 font-medium">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sedang mengunggah...
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-indigo-50/50 border-indigo-100">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-indigo-800">
                  <CheckCircle2 className="h-4 w-4" />
                  Instruksi Supabase
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-indigo-700 leading-relaxed">
                  Agar fitur upload ini berfungsi, Anda harus:
                </p>
                <ol className="text-xs text-indigo-700 space-y-2 list-decimal pl-4">
                  <li>Buka Dashboard Supabase Anda.</li>
                  <li>Pilih menu <b>Storage</b> di sidebar kiri.</li>
                  <li>Klik <b>New Bucket</b> dan beri nama: <code className="bg-white px-1 rounded">photos</code></li>
                  <li>Pastikan opsi <b>Public Bucket</b> dicentang.</li>
                </ol>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Foto ({photos.length})</CardTitle>
              <Button variant="outline" size="sm" className="text-xs">
                <RefreshCw className="mr-2 h-3 w-3" /> Refresh
              </Button>
            </CardHeader>
            <CardContent>
              {photos.length === 0 ? (
                <div className="py-20 text-center border-2 border-dashed rounded-xl text-gray-400">
                  <ImageOff className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Belum ada foto di galeri ini.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className="group relative aspect-square rounded-lg overflow-hidden border bg-gray-100">
                      <img 
                        src={photo.url} 
                        className="h-full w-full object-cover" 
                        alt={photo.filename}
                        loading="lazy"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 text-white text-[10px] truncate">
                        {photo.filename}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleryDetail;
```

Wait, I need to provide the *entire* file content in the `dyad-write` tag because the previous one was incomplete and likely didn't save correctly or left the file in a broken state.

Let's rewrite the whole file.-center gap-4">
          <Link to="/dashboard/galleries" className="text-gray-400 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-3xl font-bold">Detail Galeri</h1>
          <Badge className="ml-auto bg-amber-100 text-amber-700 border-amber-200">Menunggu Pilihan</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Upload className="h-5 w-5 text-indigo-600" />
                  Upload Foto Langsung
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-xl py-10 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <FileUp className="h-10 w-10 text-gray-300 mb-2" />
                  <p className="text-sm font-medium text-gray-600">Klik untuk pilih file</p>
                  <p className="text-xs text-gray-400 mt-1">Mendukung JPG, PNG (Max 5MB/file)</p>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>
                
                {uploading && (
                  <div className="flex items-center justify-center gap-2 text-sm text-indigo-600 font-medium">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sedang mengunggah...
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-indigo-50/50 border-indigo-100">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-indigo-800">
                  <CheckCircle2 className="h-4 w-4" />
                  Instruksi Supabase
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-indigo-700 leading-relaxed">
                  Agar fitur upload ini berfungsi, Anda harus:
                </p>
                <ol className="text-xs text-indigo-700 space-y-2 list-decimal pl-4">
                  <li>Buka Dashboard Supabase Anda.</li>
                  <li>Pilih menu <b>Storage</b> di sidebar kiri.</li>
                  <li>Klik <b>New Bucket</b> dan beri nama: <code className="bg-white px-1 rounded">photos</code></li>
                  <li>Pastikan opsi <b>Public Bucket</b> dicentang.</li>
                </ol>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Foto ({photos.length})</CardTitle>
              <Button variant="outline" size="sm" className="text-xs">
                <RefreshCw className="mr-2 h-3 w-3" /> Refresh
              </Button>
            </CardHeader>
            <CardContent>
              {photos.length === 0 ? (
                <div className="py-20 text-center border-2 border-dashed rounded-xl text-gray-400">
                  <ImageOff className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Belum ada foto di galeri ini.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className="group relative aspect-square rounded-lg overflow-hidden border bg-gray-100">
                      <img 
                        src={photo.url} 
                        className="h-full w-full object-cover" 
                        alt={photo.filename}
                        loading="lazy"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 text-white text-[10px] truncate">
                        {photo.filename}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleryDetail;