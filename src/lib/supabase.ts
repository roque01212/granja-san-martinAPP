import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';
import { config, isSupabaseConfigured } from './config';
const fallbackUrl = 'https://placeholder.supabase.co';
const fallbackKey = 'placeholder-key';
export const supabase = createClient(config.supabaseUrl || fallbackUrl, config.supabaseKey || fallbackKey, {
  auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false },
});
if (Platform.OS !== 'web' && isSupabaseConfigured) {
  AppState.addEventListener('change', (state) => state === 'active' ? supabase.auth.startAutoRefresh() : supabase.auth.stopAutoRefresh());
}
