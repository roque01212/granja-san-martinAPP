import { createClient } from '@supabase/supabase-js';
const [email,role='seller',displayName] = process.argv.slice(2);
if(!email||!['admin','manager','seller'].includes(role)){console.error('Uso: node scripts/set-role.mjs correo rol [nombre]');process.exit(1)}
const url=process.env.SUPABASE_URL;const key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)throw new Error('Definí SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY sólo en esta terminal.');
const client=createClient(url,key,{auth:{persistSession:false}});const{data,error}=await client.auth.admin.listUsers({page:1,perPage:1000});if(error)throw error;const user=data.users.find(u=>u.email?.toLowerCase()===email.toLowerCase());if(!user)throw new Error('Usuario no encontrado');const{error:updateError}=await client.from('profiles').update({role,display_name:displayName||email.split('@')[0]}).eq('id',user.id);if(updateError)throw updateError;console.log('Rol actualizado:',email,role);
