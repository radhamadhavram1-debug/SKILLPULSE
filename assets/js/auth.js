const KEY='skillpulse_auth_v1';
export function getSession(){ try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch{return null} }
export function initAuth(){ return getSession(); }
export function login({email,role='student'}={}) {
  const session={authenticated:true,email,role,loggedInAt:new Date().toISOString()};
  localStorage.setItem(KEY,JSON.stringify(session)); return session;
}
export function logout(){localStorage.removeItem(KEY);}
export function canAccess(role){const s=getSession();return !!s && s.role===role;}
export function hasPermission(role, allowed){return Array.isArray(allowed)&&allowed.includes(role);}
