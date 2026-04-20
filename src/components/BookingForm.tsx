import React, { useState, useRef } from 'react';
import { 
  Calendar, User, Mail, Phone, Send, CheckCircle2, 
  Loader2, FileText, MessageSquare, CalendarCheck, 
  Zap, Download, Check, CreditCard, Upload, Image as ImageIcon, MapPin 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { showSuccess, showError } from '@/utils/toast';
import { cn } from '@/lib/utils';
import { generateInvoicePDF } from '@/services/pdfGenerator';
import { uploadToGoogleDrive, saveToGoogleSheets } from '@/services/googleIntegration';

interface BookingFormProps {
  vendor: {
    name: string;
    color: string;
    packages: any[];
  };
}

const BookingForm = ({ vendor }: BookingFormProps) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0); // 0: Form, 1: Payment, 2: Processing, 3: Success
  const [activeSubStep, setActiveSubStep] = useState(0);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    eventDate: '',
    venueAddress: '',
    selectedPackageId: vendor.packages[0].id,
  });

  const selectedPackage = vendor.packages.find(p => p.id === formData.selectedPackageId);
  const dpAmount = selectedPackage.price * 0.3; // DP 30%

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProofFile(e.target.files[0]);
    }
  };

  const handleSubmitFinal = async () => {
    if (!proofFile) {
      showError('Silakan upload bukti transfer terlebih dahulu.');
      return;
    }

    setLoading(true);
    setStep(2);
    
    // 1. Simulasi Upload ke Drive
    setActiveSubStep(0);
    await uploadToGoogleDrive(proofFile, `Bukti_Transfer_${formData.clientName}`);
    
    // 2. Simulasi Simpan ke Sheets
    setActiveSubStep(1);
    await saveToGoogleSheets({ ...formData, package: selectedPackage.name, dp: dpAmount });
    
    // 3. Simulasi Step lainnya
    for (let i = 2; i < automationSteps.length; i++) {
      setActiveSubStep(i);
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
    
    setStep(3);
    setLoading(false);
    showSuccess('Booking dan Pembayaran DP Berhasil!');
  };

  const handleDownloadInvoice = () => {
    const bookingData = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      clientName: formData.clientName,
      clientEmail: formData.clientEmail || 'client@example.com',
      clientPhone: formData.clientPhone,
      eventType: vendor.name,
      packageName: selectedPackage.name,
      eventDate: formData.eventDate,
      venueAddress: formData.venueAddress,
      amount: selectedPackage.price,
    };
    
    const pdfBlob = generateInvoicePDF(bookingData);
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice-${vendor.name}-${formData.clientName}.pdf`;
    link.click();
  };

  const colorClasses: Record<string, string> = {
    indigo: 'border-t-indigo-600 text-indigo-600 bg-indigo-600 hover:bg-indigo-700',
    emerald: 'border-t-emerald-600 text-emerald-600 bg-emerald-600 hover:bg-emerald-700',
    amber: 'border-t-amber-600 text-amber-600 bg-amber-600 hover:bg-amber-700',
    rose: 'border-t-rose-600 text-rose-600 bg-rose-600 hover:bg-rose-700',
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
            <h3 className="text-2xl font-bold text-gray-900">Booking & DP Berhasil!</h3>
            <p className="text-gray-600 px-6">Data Anda telah tersimpan di sistem kami. Invoice dan bukti bayar telah dikirim ke WhatsApp.</p>
          </div>
          
          <div className="flex flex-col w-full gap-3 px-6">
            <Button onClick={handleDownloadInvoice} className="bg-indigo-600 hover:bg-indigo-700 h-12">
              <Download className="mr-2 h-4 w-4" /> Unduh Invoice PDF
            </Button>
            <Button variant="outline" onClick={() => setStep(0)} className="h-12">
              Buat Pesanan Baru
            </Button>
          </div>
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
          <CardDescription>Silakan transfer DP untuk mengamankan jadwal Anda.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">Total DP:</span>
              <span className="text-xl font-black text-gray-900">Rp {dpAmount.toLocaleString('id-ID')}</span>
            </div>
            <div className="space-y-3 pt-4 border-t border-gray-200">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Bank Transfer</p>
                <p className="font-bold text-gray-900">Bank MANDIRI - 1710015105664</p>
                <p className="text-sm text-gray-600">a.n. Moh Zidny Firhan Rizaldi</p>
              </div>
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
                  <ImageIcon className="h-10 w-10 text-green-500 mb-2" />
                  <p className="text-sm font-medium text-green-700">{proofFile.name}</p>
                  <p className="text-xs text-green-600 mt-1">Klik untuk ganti file</p>
                </>
              ) : (
                <>
                  <Upload className="h-10 w-10 text-gray-300 mb-2" />
                  <p className="text-sm font-medium text-gray-600">Klik untuk pilih file</p>
                  <p className="text-xs text-gray-400 mt-1">Format: JPG, PNG, PDF (Max 5MB)</p>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*,.pdf" 
                onChange={handleFileChange} 
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-12" onClick={() => setStep(0)}>Kembali</Button>
            <Button 
              className={cn("flex-[2] h-12 text-white font-bold", colorClasses[vendor.color].split(' ').slice(2).join(' '))}
              onClick={handleSubmitFinal}
              disabled={!proofFile}
            >
              Konfirmasi & Selesai
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("w-full max-w-lg mx-auto shadow-xl border-t-4", colorClasses[vendor.color].split(' ')[0])}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Booking {vendor.name}</CardTitle>
        <CardDescription className="text-center">Silakan lengkapi data untuk reservasi jadwal.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleNextToPayment} className="space-y-6">
          <div className="space-y-4">
            <Label className="text-base font-bold">Pilih Paket</Label>
            <div className="grid gap-3">
              {vendor.packages.map((pkg) => (
                <div 
                  key={pkg.id}
                  onClick={() => setFormData({...formData, selectedPackageId: pkg.id})}
                  className={cn(
                    "p-4 rounded-xl border-2 cursor-pointer transition-all",
                    formData.selectedPackageId === pkg.id 
                      ? `border-${vendor.color}-600 bg-${vendor.color}-50/50` 
                      : "border-gray-100 hover:border-gray-200"
                  )}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-900">{pkg.name}</span>
                    <span className={cn("font-black", `text-${vendor.color}-600`)}>
                      Rp {pkg.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <ul className="text-[11px] text-gray-500 flex flex-wrap gap-x-3 gap-y-1">
                    {pkg.features.map((f: string, i: number) => (
                      <li key={i} className="flex items-center gap-1">
                        <Check className="h-3 w-3" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <div className="space-y-2">
              <Label>Nama Lengkap</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input className="pl-10" placeholder="Contoh: Budi Santoso" required value={formData.clientName} onChange={e => setFormData({...formData, clientName: e.target.value})} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Alamat Venue</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input className="pl-10" placeholder="Contoh: Gedung Serbaguna, Ponorogo" required value={formData.venueAddress} onChange={e => setFormData({...formData, venueAddress: e.target.value})} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>WhatsApp</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input className="pl-10" placeholder="0812..." required value={formData.clientPhone} onChange={e => setFormData({...formData, clientPhone: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Tanggal & Waktu</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input type="datetime-local" className="pl-10" required value={formData.eventDate} onChange={e => setFormData({...formData, eventDate: e.target.value})} />
                </div>
              </div>
            </div>
          </div>

          <Button type="submit" className={cn("w-full text-white h-14 font-bold text-lg shadow-lg", colorClasses[vendor.color].split(' ').slice(2).join(' '))} disabled={loading}>
            Lanjut ke Pembayaran <Send className="ml-2 h-5 w-5" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default BookingForm;