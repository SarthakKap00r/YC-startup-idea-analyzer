import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

export async function saveEmail(email) {
  const { error } = await supabase
    .from('waitlist')
    .insert([{ email, created_at: new Date().toISOString() }])
  if (error && error.code !== '23505') throw error // ignore duplicate
}
