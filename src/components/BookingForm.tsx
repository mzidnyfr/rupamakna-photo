import React, { useState, useEffect } from 'react';
import { Calendar, User, Mail, Phone, Camera, Send, CheckCircle2, Loader2, FileText, MessageSquare, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { showSuccess, showError } from '@/utils/toast';
import { cn } from '@/lib/utils';

const BookingForm = () => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0); // 0: Form, 1: Processing, 2: Success
  const [activeSubStep, setActiveSubStep] = useState(0);
  
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    eventDate: '',
    eventType: 'Photography',
    amount: 500
  });

  const automationSteps = [
    { label: 'Saving booking to database...', icon: Loader2 },
    { label: 'Syncing with Google Calendar...', icon: CalendarCheck },
    { label: 'Generating PDF Invoice...', icon: FileText },
    { label: 'Sending WhatsApp notification...', icon: MessageSquare },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStep(1);
    
    // Simulate the automation chain
    for (let i = 0; i < automationSteps.length; i++) {
      setActiveSubStep(i);
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
    
    setStep(2);
    setLoading(false);
    showSuccess('Booking confirmed and automated!');
  };

  if (step === 1) {
    return (
      <Card className="w-full max-w-lg mx-auto shadow-xl border-t-4 border-t-indigo-600 py-12">
        <CardContent className="flex flex-col items-center justify-center space-y-8">
          <div className="relative">
            <div className="h-24 w-24 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
            <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 text-indigo-600" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900">Processing Your Booking</h3>
            <p className="text-gray-500">Our automation engine is working...</p>
          </div>
          <div className="w-full max-w-xs space-y-4">
            {automationSteps.map((s, i) => (
              <div key={i} className={cn(
                "flex items-center gap-3 transition-opacity duration-300",
                i > activeSubStep ? "opacity-30" : "opacity-100"
              )}>
                {i < activeSubStep ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : i === activeSubStep ? (
                  <Loader2 className="h-5 w-5 text-indigo-600 animate-spin" />
                ) : (
                  <div className="h-5 w-5 rounded-full border-2 border-gray-200" />
                )}
                <span className={cn(
                  "text-sm font-medium",
                  i === activeSubStep ? "text-indigo-600" : "text-gray-600"
                )}>{s.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (step === 2) {
    return (
      <Card className="w-full max-w-lg mx-auto shadow-xl border-t-4 border-t-green-500 py-12">
        <CardContent className="flex flex-col items-center justify-center text-center space-y-6">
          <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h3>
            <p className="text-gray-600">
              Thank you, {formData.clientName}. We've sent your invoice to {formData.clientPhone} via WhatsApp.
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setStep(0)}
            className="mt-4"
          >
            Make Another Booking
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-lg mx-auto shadow-xl border-t-4 border-t-indigo-600">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">Book Your Session</CardTitle>
        <CardDescription className="text-center">
          Fill out the form below to secure your date.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                id="name" 
                placeholder="John Doe" 
                className="pl-10" 
                required 
                value={formData.clientName}
                onChange={(e) => setFormData({...formData, clientName: e.target.value})}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="john@example.com" 
                  className="pl-10" 
                  required 
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({...formData, clientEmail: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone (WhatsApp)</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="phone" 
                  placeholder="+1234567890" 
                  className="pl-10" 
                  required 
                  value={formData.clientPhone}
                  onChange={(e) => setFormData({...formData, clientPhone: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Event Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="date" 
                  type="datetime-local" 
                  className="pl-10" 
                  required 
                  value={formData.eventDate}
                  onChange={(e) => setFormData({...formData, eventDate: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Event Type</Label>
              <div className="relative">
                <Camera className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <select 
                  id="type"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.eventType}
                  onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                >
                  <option>Photography</option>
                  <option>Videography</option>
                  <option>Event Planning</option>
                  <option>Catering</option>
                </select>
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700" disabled={loading}>
            {loading ? 'Processing...' : 'Confirm Booking'}
            <Send className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default BookingForm;