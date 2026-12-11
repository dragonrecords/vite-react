import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Si las variables de entorno existen, mandan. Si no, usamos estos valores
// por defecto (la publishable key es pública por diseño y RLS protege la tabla).
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://nenuhkxqvocdqvvuohfy.supabase.co'

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_hYNSPt1i4QccCQuoLvphOA_yuFpqAnt'

export const supabaseConfigError: string | null = null

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey)
