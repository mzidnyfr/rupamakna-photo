import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Book from "./pages/Book";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import Settings from "./pages/Settings";
import Bookings from "./pages/Bookings";
import Calendar from "./pages/Calendar";
import ClientGallery from "./pages/PhotoPick/ClientGallery";
import AdminGalleries from "./pages/PhotoPick/AdminGalleries";
import AdminGalleryDetail from "./pages/PhotoPick/AdminGalleryDetail";
import GalleryLogin from "./pages/PhotoPick/GalleryLogin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner position="top-center" />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/book" element={<Navigate to="/" replace />} />
          <Route path="/book/:vendorId" element={<Book />} />
          
          {/* Client Photo Pick Routes */}
          <Route path="/gallery/login" element={<GalleryLogin />} />
          <Route path="/gallery/:id" element={<ClientGallery />} />
          
          {/* Admin Routes */}
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/settings" element={<Settings />} />
          
          {/* Admin Photo Pick Management */}
          <Route path="/dashboard/galleries" element={<AdminGalleries />} />
          <Route path="/dashboard/galleries/:id" element={<AdminGalleryDetail />} />
          
          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;