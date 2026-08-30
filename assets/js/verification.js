export async function verifyCredential(credential){
  const text=JSON.stringify(credential,Object.keys(credential||{}).sort());
  const data=new TextEncoder().encode(text);
  const digest=await crypto.subtle.digest('SHA-256',data);
  const fingerprint=[...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
  return {verified:Boolean(credential?.issuer),fingerprint};
}
export async function sha256(value){return verifyCredential({value}).then(x=>x.fingerprint);}
