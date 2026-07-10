-- Skrip SQL Lengkap untuk Inisialisasi Database BookFlow & Photo Pick
-- Jalankan skrip ini di SQL Editor Supabase Anda

-- Aktifkan ekstensi UUID jika belum aktif
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TABEL PENGATURAN VENDOR (vendor_settings)
CREATE TABLE IF NOT EXISTS public.vendor_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_id TEXT UNIQUE NOT NULL,
    business_name TEXT NOT NULL,
    google_calendar_id TEXT,
    whatsapp_token TEXT,
    whatsapp_device TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. TABEL PESANAN / BOOKING (bookings)
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vendor_id TEXT NOT NULL,
    client_name TEXT NOT NULL,
    client_email TEXT NOT NULL,
    client_phone TEXT NOT NULL,
    event_date DATE NOT NULL,
    event_type TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
    amount NUMERIC(12, 2) NOT NULL,
    proof_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. TABEL GALERI SELEKSI FOTO (galleries)
CREATE TABLE IF NOT EXISTS public.galleries (
    id TEXT PRIMARY KEY, -- Menggunakan ID kustom seperti GAL-001 atau UUID dalam bentuk teks
    client_name TEXT NOT NULL,
    event_name TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'editing', 'finished')),
    max_selection INTEGER DEFAULT 30 NOT NULL,
    password TEXT,
    expires_at DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. TABEL KOLEKSI FOTO (photos)
CREATE TABLE IF NOT EXISTS public.photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    gallery_id TEXT REFERENCES public.galleries(id) ON DELETE CASCADE NOT NULL,
    filename TEXT NOT NULL,
    url TEXT NOT NULL,
    is_selected BOOLEAN DEFAULT FALSE NOT NULL,
    client_note TEXT,
    drive_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Aktifkan akses publik (bypass RLS untuk kemudahan integrasi awal)
ALTER TABLE public.vendor_settings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.galleries DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.photos DISABLE ROW LEVEL SECURITY;