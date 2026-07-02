export const config = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseKey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '',
  establishmentId: process.env.EXPO_PUBLIC_ESTABLISHMENT_ID ?? '00000000-0000-0000-0000-000000000001',
};
export const isSupabaseConfigured = Boolean(config.supabaseUrl && config.supabaseKey && !config.supabaseUrl.includes('your-project'));
