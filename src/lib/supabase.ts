import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseConfigError: string | null =
  !supabaseUrl || !supabaseAnonKey
    ? 'Falta configurar VITE_SUPABASE_URL y/o VITE_SUPABASE_ANON_KEY en Vercel. Después de agregarlas, hacé un nuevo deploy.'
    : null

export const supabase: SupabaseClient = createClient(
  supabaseUrl || 'https://nenuhkxqvocdqvvuohfy.supabase.co/rest/v1/',
  supabaseAnonKey || 'sb_publishable_hYNSPt1i4QccCQuoLvphOA_yuFpqAnt',
)
