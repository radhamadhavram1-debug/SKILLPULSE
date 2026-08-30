export function calculateMatch(studentSkills={}, requiredSkills=[]){
  if(!requiredSkills.length)return {score:0,missing:[],explanation:'No required skills supplied.'};
  let total=0; const missing=[];
  for(const r of requiredSkills){const have=Number(studentSkills[r.skill]||0);const min=Number(r.min||0);total+=Math.min(100,(have/min)*100||0);if(have<min)missing.push({skill:r.skill,gap:min-have})}
  const score=Math.round(total/requiredSkills.length);
  return {score,missing,explanation:`${missing.length} skill gap(s) identified; score reflects proficiency against required thresholds.`};
}
