import React, { useState } from 'react';
import { Save, MessageSquare, Calendar, Building, CreditCard, Globe, FileText, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { showSuccess } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';

const SettingsPage = () => {
  const [loading, setLoading] = useState(false);
  const [templates, setTemplates] = useState({
    initialLink: "Halo {name},\n\nSilakan pilih foto Anda di link berikut:\n{link}\n\nAnda dapat memilih maksimal {max} foto.\n\nTerima kasih!",
    reminder: "Halo {name},\n\nIni adalah pengingat untuk segera memilih foto Anda.\n\nLink: {link}\nSisa waktu: {duration}\n\nTerima kasih!",
    result: "Halo Admin,\n\nBerikut foto-foto pilihan saya untuk project {event}:\n{list}\n\nTerima kasih!"
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      showSuccess('Pengaturan berhasil diperbarui!');
      setLoading(false);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Pengaturan</h1>
            <p className="text-gray-500">Konfigurasi sistem dan template pesan.</p>
          </div>
          <Button onClick={handleSave} disabled={loading} className="bg-stone-900 rounded-none px-8">
            {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>

        <Tabs defaultValue="business" className="w-full">
          <TabsList className="bg-white border-b rounded-none w-full justify-start h-12 p-0">
            <TabsTrigger value="business" className="rounded-none border-b-2 border-transparent data-[state=active]:border-stone-900 data-[state=active]:bg-transparent px-6">Profil Bisnis</TabsTrigger>
            <TabsTrigger value="templates" className="rounded-none border-b-2 border-transparent data-[state=active]:border-stone-900 data-[state=active]:bg-transparent px-6">Template WhatsApp</TabsTrigger>
            <TabsTrigger value="seo" className="rounded-none border-b-2 border-transparent data-[state=active]:border-stone-900 data-[state=active]:bg-transparent px-6">SEO Halaman Klien</TabsTrigger>
            <TabsTrigger value="integrations" className="rounded-none border-b-2 border-transparent data-[state=active]:border-stone-900 data-[state=active]:bg-transparent px-6">Integrasi</TabsTrigger>
          </TabsList>

          <TabsContent value="business" className="pt-6 space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader><CardTitle>Informasi Bisnis</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Nama Studio</Label><Input defaultValue="RUPAMAKNA CREATIVE" /></div>
                  <div className="space-y-2"><Label>WhatsApp Admin</Label><Input defaultValue="085235111741" /></div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="pt-6 space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Template Pesan Otomatis</CardTitle>
                <CardDescription>Gunakan variabel seperti {'{name}'}, {'{link}'}, {'{max}'} untuk kustomisasi otomatis.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Pesan Kirim Link (Admin → Klien)</Label>
                  <Textarea className="min-h-[120px]" value={templates.initialLink} onChange={e => setTemplates({...templates, initialLink: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Pesan Pengingat / Reminder</Label>
                  <Textarea className="min-h-[120px]" value={templates.reminder} onChange={e => setTemplates({...templates, reminder: e.target.value})} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="seo" className="pt-6 space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>SEO & Metadata</CardTitle>
                <CardDescription>Atur bagaimana link galeri muncul saat dibagikan di WhatsApp atau media sosial.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Default Meta Title</Label>
                  <Input placeholder="Contoh: Galeri Foto {clientName} | Rupamakna" />
                </div>
                <div className="space-y-2">
                  <Label>Default Meta Description</Label>
                  <Textarea placeholder="Contoh: Lihat dan pilih foto terbaik Anda di galeri resmi Rupamakna Creative." />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integrations" className="pt-6">
            <Card className="border-none shadow-sm">
              <CardHeader><CardTitle>Google & WhatsApp API</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start"><Globe className="mr-2 h-4 w-4" /> Hubungkan Custom Domain</Button>
                <Button variant="outline" className="w-full justify-start"><MessageSquare className="mr-2 h-4 w-4 text-green-600" /> Konfigurasi Fonnte API</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;