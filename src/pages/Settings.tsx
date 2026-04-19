import React, { useState } from 'react';
import { Save, Globe, MessageSquare, Calendar, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { showSuccess } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';

const SettingsPage = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    businessName: 'My Creative Studio',
    whatsappToken: '',
    googleCalendarId: '',
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      showSuccess('Settings saved successfully!');
      setLoading(false);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Settings</h1>
          <Button onClick={handleSave} disabled={loading} className="bg-indigo-600">
            <Save className="mr-2 h-4 w-4" />
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>

        <div className="grid gap-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-indigo-600" />
                <CardTitle>General Settings</CardTitle>
              </div>
              <CardDescription>Manage your basic business information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name</Label>
                <Input 
                  id="businessName" 
                  value={settings.businessName}
                  onChange={(e) => setSettings({...settings, businessName: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-green-600" />
                <CardTitle>WhatsApp Integration (Fonnte)</CardTitle>
              </div>
              <CardDescription>Connect your WhatsApp account to send automated invoices.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="whatsappToken">Fonnte API Token</Label>
                <Input 
                  id="whatsappToken" 
                  type="password" 
                  placeholder="Enter your Fonnte token"
                  value={settings.whatsappToken}
                  onChange={(e) => setSettings({...settings, whatsappToken: e.target.value})}
                />
              </div>
              <p className="text-xs text-gray-500">You can find your token in the Fonnte dashboard.</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <CardTitle>Google Calendar</CardTitle>
              </div>
              <CardDescription>Sync your bookings with your Google Calendar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full">
                <Shield className="mr-2 h-4 w-4" />
                Connect Google Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;