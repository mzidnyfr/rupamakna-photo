import React, { useState, useEffect } from 'react';
import { Save, Globe, MessageSquare, Calendar, Shield, MapPin, CreditCard, Building } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';

const SettingsPage = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    businessName: 'RUPAMAKNA CREATIVE',
    address: 'Jl. Indragiri, RT 01 / RW 01, Dukuh Masaran, Desa Nambak, Kec. Bungkal, Kab. Ponorogo, Jawa Timur',
    phone: '0852-3511-1741',
    bankName: 'MANDIRI',
    bankAccount: '1710015105664',
    bankOwner: 'Moh Zidny Firhan Rizaldi',
    whatsappToken: '',
    googleCalendarId: '',
  });

  const handleSave = () => {
    setLoading(true);
    // Di sini nantinya akan menyimpan ke Supabase
    setTimeout(() => {
      showSuccess('Pengaturan bisnis berhasil diperbarui!');
      setLoading(false);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Pengaturan Sistem</h1>
            <p className="text-gray-500">Kelola identitas bisnis dan integrasi otomasi Rupamakna.</p>
          </div>
          <Button onClick={handleSave} disabled={loading} className="bg-stone-900 hover:bg-stone-800 rounded-none px-8">
            <Save className="mr-2 h-4 w-4" />
            {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Profil Bisnis */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-stone-900" />
                  <CardTitle>Profil Bisnis & Invoice</CardTitle>
                </div>
                <CardDescription>Detail ini akan muncul secara otomatis pada Invoice PDF klien.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nama Bisnis</Label>
                    <Input 
                      value={settings.businessName}
                      onChange={(e) => setSettings({...settings, businessName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Nomor WhatsApp Bisnis</Label>
                    <Input 
                      value={settings.phone}
                      onChange={(e) => setSettings({...settings, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Alamat Kantor</Label>
                  <Textarea 
                    className="min-h-[100px]"
                    value={settings.address}
                    onChange={(e) => setSettings({...settings, address: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Informasi Bank */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-stone-900" />
                  <CardTitle>Informasi Rekening Bank</CardTitle>
                </div>
                <CardDescription>Digunakan untuk instruksi pembayaran DP oleh klien.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Nama Bank</Label>
                    <Input 
                      placeholder="Contoh: MANDIRI"
                      value={settings.bankName}
                      onChange={(e) => setSettings({...settings, bankName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Nomor Rekening</Label>
                    <Input 
                      placeholder="0000-0000-0000"
                      value={settings.bankAccount}
                      onChange={(e) => setSettings({...settings, bankAccount: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Nama Pemilik Rekening</Label>
                  <Input 
                    placeholder="Nama sesuai buku tabungan"
                    value={settings.bankOwner}
                    onChange={(e) => setSettings({...settings, bankOwner: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Integrasi */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  <CardTitle>WhatsApp (Fonnte)</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>API Token</Label>
                  <Input 
                    type="password" 
                    placeholder="Masukkan token Fonnte"
                    value={settings.whatsappToken}
                    onChange={(e) => setSettings({...settings, whatsappToken: e.target.value})}
                  />
                </div>
                <Button variant="outline" className="w-full text-xs">Cek Koneksi</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <CardTitle>Google Calendar</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  <Shield className="mr-2 h-4 w-4" />
                  Hubungkan Google
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;