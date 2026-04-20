import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Jika kredensial belum ada, kita gunakan placeholder agar aplikasi tidak crash saat loading awal.
// Fitur database akan berfungsi normal setelah integrasi Supabase ditambahkan.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder-project.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials are missing. Please click the 'Add Supabase' button to connect your project.");
}