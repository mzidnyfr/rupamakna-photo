import React, { useState, useRef } from 'react';
import { 
  Calendar, User, Mail, Phone, Send, CheckCircle2, 
  Loader2, FileText, MessageSquare, CalendarCheck, 
  Zap, Download, Check, CreditCard, Upload, Image as ImageIcon, MapPin, Instagram, Plus, Minus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { showSuccess, showError } from '@/utils/toast';
import { cn } from '@/lib/utils';
import { generateInvoicePDF } from '@/services/pdfGenerator';
import { uploadToGoogleDrive, saveToGoogleSheets } from '@/services/googleIntegration';

interface BookingFormProps {
  vendor: {
    id: string;
    name: string;
    color: string;
    packages: any[];
    addOns?: any[];
  };
}

const BookingForm = ({ vendor }: BookingFormProps) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0); 
  const [activeSubStep, setActiveSubStep] = useState(0);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    clientName: '', // Digunakan sebagai penanggung jawab utama
    groomName: '',
    brideName: '',
    clientEmail: '',
    clientPhone: '',
    eventDate: '',
    eventTime: '',
    venueAddress: '',
    locationLink: '',
    instagramGroom: '',
    instagramBride: '',
    selectedPackageId: vendor.packages[0].id,
    selectedAddOns: [] as string[],
  });

  const isRMCapture = vendor.id === 'rm-capture';
  const selectedPackage = vendor.packages.find(p => p.id === formData.selectedPackageId);
  
  // Hitung Total
  const addOnsTotal = (vendor.addOns || [])
    .filter(addon => formData.selectedAddOns.includes(addon.id))
    .reduce((sum, addon) => sum + addon.price, 0);
  
  const totalPrice = selectedPackage.price + addOnsTotal;
  const dpAmount = totalPrice * 0.3;

  const automationSteps = [
    { label: 'Mengunggah Bukti Transfer ke Drive...', icon: Upload },
    { label: 'Menyimpan data ke Spreadsheet...', icon: FileText },
    { label: 'Sinkronisasi Google Calendar...', icon: CalendarCheck },
    { label: 'Mengirim Notifikasi WhatsApp...', icon: MessageSquare },
  ];

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(1);
  };

  const toggleAddOn = (id: string) => {
    setFormData(prev => ({
      ...prev,
      selectedAddOns: prev.selectedAddOns.includes(id)
        ? prev.selectedAddOns.filter(item => item !== id)
        : [...prev.selectedAddOns, id]
    }));
  };

  const handleSubmitFinal = async () => {
    if (!proofFile) {
      showError('Silakan upload bukti transfer terlebih dahulu.');
      return;
    }

    setLoading(true);
    setStep(2);
    
    await uploadToGoogleDrive(proofFile, `Bukti_Transfer_${formData.clientName || formData.groomName}`);
    setActiveSubStep(1);
    await saveToGoogleSheets({ ...formData, package: selectedPackage.name, total: totalPrice, dp: dpAmount });
    
    for (let i = 2; i < automationSteps.length; i++) {
      setActiveSubStep(i);
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
    
    setStep(3);
    setLoading(false);
    showSuccess('Booking Berhasil!');
  };

  const colorClasses: Record<string, string> = {
    indigo: 'border-t-indigo-600 text-indigo-600 bg-indigo-600 hover:bg-indigo-700',
    emerald: 'border-t-emerald-600 text-emerald-600 bg-emerald-600 hover:bg-emerald-700',
  };

  if (step === 2) {
    return (
      <Card className={cn("w-full max-w-lg mx-auto shadow-xl border-t-4 py-12", colorClasses[vendor.color].split(' ')[0])}>
        <CardContent className="flex flex-col items-center justify-center space-y-8">
          <div className="relative">
            <div className={cn("h-24 w-24 rounded-full border-4 border-gray-100 animate-spin", `border-t-${vendor.color}-600`)} />
            <Zap className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10", colorClasses[vendor.color].split(' ')[1])} />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900">Memproses Otomasi</h3>
            <p className="text-gray-500">Menghubungkan ke Google Drive & Sheets...</p>
          </div>
          <div className="w-full max-w-xs space-y-4">
            {automationSteps.map((s, i) => (
              <div key={i} className={cn("flex items-center gap-3", i > activeSubStep ? "opacity-30" : "opacity-100")}>
                {i < activeSubStep ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <s.icon className={cn("h-5 w-5", i === activeSubStep && "animate-spin")} />}
                <span className="text-sm font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (step === 3) {
    return (
      <Card className="w-full max-w-lg mx-auto shadow-xl border-t-4 border-t-green-500 py-12">
        <CardContent className="flex flex-col items-center justify-center text-center space-y-6">
          <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900">Booking Berhasil!</h3>
            <p className="text-gray-600 px-6">Data pernikahan Anda telah tersimpan. Kami akan segera menghubungi Anda via WhatsApp.</p>
          </div>
          <Button variant="outline" onClick={() => setStep(0)} className="h-12 w-full max-w-xs">
            Buat Pesanan Baru
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (step === 1) {
    return (
      <Card className={cn("w-full max-w-lg mx-auto shadow-xl border-t-4", colorClasses[vendor.color].split(' ')[0])}>
        <CardHeader>
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <CreditCard className="h-5 w-5" /> Pembayaran DP (30%)
          </CardTitle>
          <CardDescription>Transfer DP untuk mengamankan jadwal pernikahan Anda.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500">Total Biaya:</span>
              <span className="font-bold text-gray-900">Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">DP yang harus dibayar:</span>
              <span className="text-xl font-black text-indigo-600">Rp {dpAmount.toLocaleString('id-ID')}</span>
            </div>
            <div className="space-y-1 pt-4 border-t border-gray-200">
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Bank Transfer</p>
              <p className="font-bold text-gray-900">MANDIRI - 1710015105664</p>
              <p className="text-xs text-gray-600">a.n. Moh Zidny Firhan Rizaldi</p>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Upload Bukti Transfer</Label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all",
                proofFile ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-indigo-400 hover:bg-indigo-50"
              )}
            >
              {proofFile ? (
                <>
                  <CheckCircle2 className="h-10 w-10 text-green-500 mb-2" />
                  <p className="text-sm font-medium text-green-700">{proofFile.name}</p>
                </>
              ) : (
                <>
                  <Upload className="h-10 w-10 text-gray-300 mb-2" />
                  <p className="text-sm font-medium text-gray-600">Klik untuk pilih file</p>
                </>
              )}
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*,.pdf" onChange={handleFileChange} />
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-12" onClick={() => setStep(0)}>Kembali</Button>
            <Button 
              className={cn("flex-[2] h-12 text-white font-bold", colorClasses[vendor.color].split(' ').slice(2).join(' '))}
              onClick={handleSubmitFinal}
              disabled={!proofFile}
            >
              Konfirmasi Booking
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("w-full max-w-2xl mx-auto shadow-xl border-t-4", colorClasses[vendor.color].split(' ')[0])}>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Form Booking {vendor.name}</CardTitle>
        <CardDescription>Lengkapi detail hari bahagia Anda di bawah ini.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleNextToPayment} className="space-y-8">
          {/* Section 1: Package & Add-Ons */}
          <div className="space-y-4">
            <Label className="text-sm font-black uppercase tracking-widest text-gray-400">1. Pilih Paket & Add-On</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {vendor.packages.map((pkg) => (
                <div 
                  key={pkg.id}
                  onClick={() => setFormData({...formData, selectedPackageId: pkg.id})}
                  className={cn(
                    "p-4 rounded-xl border-2 cursor-pointer transition-all",
                    formData.selectedPackageId === pkg.id 
                      ? `border-${vendor.color}-600 bg-${vendor.color}-50/30` 
                      : "border-gray-100 hover:border-gray-200"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-gray-900 leading-tight">{pkg.name}</span>
                    <span className={cn("font-black text-sm", `text-${vendor.color}-600`)}>
                      {pkg.price / 1000000}jt
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 line-clamp-1">{pkg.features[0]}...</p>
                </div>
              ))}
            </div>

            {isRMCapture && vendor.addOns && (
              <div className="pt-2">
                <Label className="text-xs font-bold text-gray-600 mb-2 block">Add-On Tambahan (Opsional)</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {vendor.addOns.map((addon) => (
                    <div 
                      key={addon.id}
                      onClick={() => toggleAddOn(addon.id)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all",
                        formData.selectedAddOns.includes(addon.id) ? "bg-indigo-50 border-indigo-200" : "bg-white border-gray-100"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <div className={cn("h-4 w-4 rounded border flex items-center justify-center", formData.selectedAddOns.includes(addon.id) ? "bg-indigo-600 border-indigo-600" : "border-gray-300")}>
                          {formData.selectedAddOns.includes(addon.id) && <Check className="h-3 w-3 text-white" />}
                        </div>
                        <span className="text-xs font-medium">{addon.name}</span>
                      </div>
                      <span className="text-[10px] font-bold text-gray-400">+{(addon.price / 1000).toLocaleString()}k</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Client Details */}
          <div className="space-y-4 pt-6 border-t">
            <Label className="text-sm font-black uppercase tracking-widest text-gray-400">2. Detail Mempelai</Label>
            
            {isRMCapture ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nama CPP (Mempelai Pria)</Label>
                  <Input placeholder="Nama Lengkap CPP" required value={formData.groomName} onChange={e => setFormData({...formData, groomName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Nama CPW (Mempelai Wanita)</Label>
                  <Input placeholder="Nama Lengkap CPW" required value={formData.brideName} onChange={e => setFormData({...formData, brideName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Instagram CPP</Label>
                  <div className="relative">
                    <Instagram className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input className="pl-10" placeholder="@username" value={formData.instagramGroom} onChange={e => setFormData({...formData, instagramGroom: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Instagram CPW</Label>
                  <div className="relative">
                    <Instagram className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input className="pl-10" placeholder="@username" value={formData.instagramBride} onChange={e => setFormData({...formData, instagramBride: e.target.value})} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Label>Nama Lengkap</Label>
                <Input placeholder="Nama Lengkap Anda" required value={formData.clientName} onChange={e => setFormData({...formData, clientName: e.target.value})} />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nomor WhatsApp</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input className="pl-10" placeholder="0812..." required value={formData.clientPhone} onChange={e => setFormData({...formData, clientPhone: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input className="pl-10" type="email" placeholder="email@anda.com" required value={formData.clientEmail} onChange={e => setFormData({...formData, clientEmail: e.target.value})} />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Event Details */}
          <div className="space-y-4 pt-6 border-t">
            <Label className="text-sm font-black uppercase tracking-widest text-gray-400">3. Detail Acara</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tanggal Acara</Label>
                <Input type="date" required value={formData.eventDate} onChange={e => setFormData({...formData, eventDate: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Waktu Acara (Mulai)</Label>
                <Input type="time" required value={formData.eventTime} onChange={e => setFormData({...formData, eventTime: e.target.value})} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Lokasi Acara / Nama Venue</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input className="pl-10" placeholder="Contoh: Gedung Graha Wisata, Ponorogo" required value={formData.venueAddress} onChange={e => setFormData({...formData, venueAddress: e.target.value})} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Link Share Location (Google Maps)</Label>
              <Input placeholder="https://maps.app.goo.gl/..." value={formData.locationLink} onChange={e => setFormData({...formData, locationLink: e.target.value})} />
            </div>
          </div>

          <div className="pt-6">
            <Button type="submit" className={cn("w-full text-white h-14 font-bold text-lg shadow-lg", colorClasses[vendor.color].split(' ').slice(2).join(' '))} disabled={loading}>
              Lanjut ke Pembayaran DP <Send className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-widest">Total Estimasi: Rp {totalPrice.toLocaleString('id-ID')}</p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default BookingForm;