import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../../config/supabase.js';
const LOCAL_KEY='skillpulse_db_v1';
export function initDatabase(){ return {mode: SUPABASE_URL && SUPABASE_ANON_KEY ? 'supabase' : 'demo'}; }
export function localStore(){ try{return JSON.parse(localStorage.getItem(LOCAL_KEY)||'{}')}catch{return {}} }
export function saveLocal(key,value){const db=localStore();db[key]=value;localStorage.setItem(LOCAL_KEY,JSON.stringify(db));}
export async function getSupabaseClient(){
 if(!(SUPABASE_URL && SUPABASE_ANON_KEY)) return null;
 try { const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2'); return createClient(SUPABASE_URL,SUPABASE_ANON_KEY); } catch(e){ console.warn('Supabase SDK unavailable; using local fallback',e); return null; }
}
export async function auditLog(event,payload={}){
 const client=await getSupabaseClient(); const row={event_type:event,payload,created_at:new Date().toISOString()};
 if(client){try{await client.from('audit_logs').insert(row);return true}catch(e){console.warn('Audit fallback:',e)}}
 const db=localStore();db.audit_logs=[...(db.audit_logs||[]),row];localStorage.setItem(LOCAL_KEY,JSON.stringify(db));return false;
}
