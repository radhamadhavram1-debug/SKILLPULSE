export function parseCSV(text){
  const rows=text.trim().split(/\r?\n/).map(r=>r.split(',').map(x=>x.trim().replace(/^"|"$/g,'')));
  if(!rows.length)return []; const headers=rows.shift(); return rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??''])));
}
export function importERPCSV(fileOrText){
  if(typeof fileOrText==='string')return Promise.resolve(parseCSV(fileOrText));
  return fileOrText.text().then(parseCSV);
}
