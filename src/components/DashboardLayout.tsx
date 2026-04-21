import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings, 
  LogOut,
  Menu,
  X,
  Image as ImageIcon,
  Camera
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import logoRm from '@/assets/logo_rm_capture.png';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Bookings', href: '/bookings', icon: Users },
    { name: 'Calendar', href: '/calendar', icon: Calendar },
    { name: 'Photo Pick', href: '/dashboard/galleries', icon: ImageIcon },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 bg-white border-r z-50">
        <div className="p-6 flex flex-col items-center gap-4 border-b">
          <img src={logoRm} alt="Logo" className="h-16 w-auto invert brightness-0" />
          <div className="text-center">
            <span className="text-[10px] font-black tracking-[0.3em] text-stone-400 uppercase">Admin Portal</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-none text-xs font-bold uppercase tracking-widest transition-all",
                location.pathname === item.href
                  ? "bg-stone-900 text-white shadow-lg"
                  : "text-stone-500 hover:bg-stone-50 hover:text-stone-900"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t">
          <Button variant="ghost" className="w-full justify-start text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-none text-xs font-bold uppercase tracking-widest">
            <LogOut className="mr-3 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b flex items-center justify-between px-4 z-50">
        <img src={logoRm} alt="Logo" className="h-8 w-auto invert brightness-0" />
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-40 pt-16">
          <nav className="p-6 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-4 px-4 py-4 text-sm font-bold uppercase tracking-widest",
                  location.pathname === item.href
                    ? "bg-stone-900 text-white"
                    : "text-stone-500"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
            <Button variant="ghost" className="w-full justify-start text-red-600 mt-8 text-sm font-bold uppercase tracking-widest">
              <LogOut className="mr-4 h-5 w-5" />
              Sign Out
            </Button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pt-16 md:pt-0">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;