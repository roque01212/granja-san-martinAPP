import { Session } from '@supabase/supabase-js';
import { router } from 'expo-router';
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { Linking } from 'react-native';
import { Profile, Role } from '@/domain/types';
import { config, isSupabaseConfigured } from '@/lib/config';
import { supabase } from '@/lib/supabase';
type AuthContextValue={session:Session|null;profile:Profile|null;loading:boolean;demo:boolean;signIn:(email:string,password:string)=>Promise<void>;signOut:()=>Promise<void>;resetPassword:(email:string)=>Promise<void>;enterDemo:(role?:Role)=>void};
const AuthContext=createContext<AuthContextValue|null>(null);
const demoProfile=(role:Role='manager'):Profile=>({id:'demo-user',establishmentId:config.establishmentId,displayName:'Roque Gerez',email:'demo@granjasanmartin.com',role,active:true});
async function handleAuthUrl(url:string){
 const params=new URLSearchParams(url.split(/[?#]/).slice(1).join('&'));
 const accessToken=params.get('access_token');const refreshToken=params.get('refresh_token');const type=params.get('type');
 if(accessToken&&refreshToken){const{error}=await supabase.auth.setSession({access_token:accessToken,refresh_token:refreshToken});if(!error&&type==='recovery')router.replace('/reset-password')}
}
export function AuthProvider({children}:PropsWithChildren){
 const[session,setSession]=useState<Session|null>(null);const[profile,setProfile]=useState<Profile|null>(null);const[loading,setLoading]=useState(true);const[demo,setDemo]=useState(false);
 useEffect(()=>{if(!isSupabaseConfigured){setLoading(false);return;}supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false)});const{data:{subscription}}=supabase.auth.onAuthStateChange((_event,nextSession)=>setSession(nextSession));Linking.getInitialURL().then(url=>url&&handleAuthUrl(url));const links=Linking.addEventListener('url',({url})=>void handleAuthUrl(url));return()=>{subscription.unsubscribe();links.remove()}},[]);
 useEffect(()=>{if(!session){if(isSupabaseConfigured)setProfile(null);return;}supabase.from('profiles').select('*').eq('id',session.user.id).single().then(({data})=>{if(data)setProfile({id:data.id,establishmentId:data.establishment_id,displayName:data.display_name,email:session.user.email??'',role:data.role as Role,active:data.active})})},[session]);
 const value=useMemo<AuthContextValue>(()=>({session,profile,loading,demo,signIn:async(email,password)=>{if(!isSupabaseConfigured)throw new Error('Configurá Supabase o usá el modo demostración.');const{error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error},signOut:async()=>{if(demo){setDemo(false);setProfile(null)}else await supabase.auth.signOut()},resetPassword:async(email)=>{const{error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:'granjasanmartin://reset-password'});if(error)throw error},enterDemo:(role='manager')=>{setDemo(true);setProfile(demoProfile(role))}}),[session,profile,loading,demo]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>{const value=useContext(AuthContext);if(!value)throw new Error('useAuth must be used inside AuthProvider');return value};
