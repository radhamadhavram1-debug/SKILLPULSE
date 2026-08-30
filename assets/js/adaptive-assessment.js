const LEVELS=['easy','medium','hard'];
export function initAdaptiveAssessment(){return {levels:LEVELS};}
export function nextDifficulty(current, correct){
  const i=Math.max(0,LEVELS.indexOf(current));
  return LEVELS[Math.min(LEVELS.length-1,Math.max(0,i+(correct?1:-1)))];
}
export function buildAdaptiveSession(questions=[], start='medium'){
  let difficulty=start; const session=[];
  for(const q of questions){ if(q.difficulty===difficulty||!session.length){session.push(q);difficulty=nextDifficulty(difficulty, q.correct===true)} }
  return session;
}
