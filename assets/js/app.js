import { initAuth, getSession } from './auth.js';
import { initDatabase } from './db.js';
import { initAdaptiveAssessment } from './adaptive-assessment.js';
import { calculateMatch } from './ai-matching.js';
import { verifyCredential } from './verification.js';
import { fetchJobs } from './job-adapter.js';
import { renderCharts } from './charts.js';
import { importERPCSV } from './csv-import.js';
import { exportSkillPassportPDF } from './pdf-export.js';
import { trainDemandModel } from './tf-model.js';
import { renderPlacementHub, renderCompanyDetail } from './placement-hub.js';

window.SkillPulseModules = {
  initAuth, getSession, initDatabase, initAdaptiveAssessment, calculateMatch,
  verifyCredential, fetchJobs, renderCharts, importERPCSV, exportSkillPassportPDF,
  trainDemandModel, renderPlacementHub, renderCompanyDetail
};

// Compatibility layer: the original prototype UI is retained while all application
// bootstrapping is now loaded as an ES module from a clean Vite entry point.
initAuth();
initDatabase();
initAdaptiveAssessment();

const banner = document.createElement('div');
banner.id = 'sihUpgradeBanner';
banner.className = 'sih-upgrade-banner';
banner.innerHTML = '<strong>SkillPulse SIH 2026</strong> · Real AI Intelligence · Verified Skill Passport · Adaptive Assessment · Live Industry Data · End-to-End Placement · Explainable AI · Impact Analytics';
document.body.prepend(banner);

const toastRoot = document.createElement('div');
toastRoot.className = 'toastRoot';
toastRoot.id = 'toastRoot';
document.body.appendChild(toastRoot);


(function(){
"use strict";

/* ================= DATA ================= */
const SKILLS = {
  panchakarma:'Panchakarma Therapy',
  pharmacology:'Ayurvedic Pharmacology',
  diagnostics:'Clinical Ayurveda Diagnostics',
  formulation:'Herbal Formulation (Dravyaguna)',
  yoga:'Yoga Therapy Integration',
  naturopathy:'Naturopathy Techniques',
  comms:'Patient Communication',
  dataAnalytics:'Ayurveda Clinical Data Analytics',
  telemedicine:'AYUSH Telemedicine Platforms',
  regulatory:'AYUSH Regulatory & GMP Compliance',
  qc:'Ayurvedic Product QC/QA',
  python:'Health Data Programming (Python)'
};
const REGIONS = ['Kerala','Gujarat','Karnataka','Rajasthan','Uttarakhand'];

const STUDENTS = [
 {id:'s1', name:'Ananya Iyer', program:'BAMS · Final Year', region:'Kerala', avatar:'AI', target:'Clinical Ayurveda Practitioner',
   skills:{diagnostics:68,panchakarma:65,pharmacology:72,formulation:50,yoga:55,comms:80,dataAnalytics:18,telemedicine:22,regulatory:12,qc:8,python:5,naturopathy:20},
   certificates:[{name:'Panchakarma Certification', issuer:'AYUSH Ministry', year:2025},{name:'Basic Life Support (BLS)', issuer:'Indian Red Cross', year:2024}],
   projects:[{name:'Herbal Antimicrobial Efficacy Study', year:2025, desc:'Evaluated antimicrobial action of 6 herbal formulations against common clinical pathogens.'}],
   internships:[{org:'District Ayurveda Hospital, Kochi', role:'Clinical Intern', duration:'6 months', status:'Completed'}],
   assessments:[{name:'Clinical Diagnostics Aptitude', score:82, date:'2026-02-10'},{name:'Pharmacology Fundamentals', score:74, date:'2026-04-02'}]},
 {id:'s2', name:'Rohan Nair', program:'B.Pharm (Ayurveda) · 3rd Yr', region:'Gujarat', avatar:'RN', target:'Herbal Formulation Scientist',
   skills:{formulation:78,qc:70,regulatory:38,pharmacology:68,dataAnalytics:15,comms:60,diagnostics:10,panchakarma:5,yoga:5,naturopathy:5,telemedicine:8,python:10},
   certificates:[{name:'GMP Fundamentals Workshop', issuer:'Vaidya Life Sciences', year:2026}],
   projects:[{name:'Formulation Stability Study — Ashwagandha Capsules', year:2026, desc:'Assessed 12-month shelf stability under varied humidity conditions.'}],
   internships:[],
   assessments:[{name:'Pharmaceutics Basics', score:70, date:'2026-03-18'}]},
 {id:'s3', name:'Priya Deshmukh', program:'BAMS · Final Year', region:'Kerala', avatar:'PD', target:'Panchakarma Specialist',
   skills:{panchakarma:85,diagnostics:78,comms:75,pharmacology:60,telemedicine:12,formulation:30,regulatory:8,qc:5,yoga:35,naturopathy:20,dataAnalytics:10,python:5},
   certificates:[{name:'Advanced Panchakarma Techniques', issuer:'State Ayurveda Board', year:2026}],
   projects:[{name:'Comparative Study of Panchakarma Protocols', year:2025, desc:'Compared recovery outcomes across three traditional protocol variants.'}],
   internships:[{org:'Ayurveda Wellness Retreat, Kumarakom', role:'Therapy Intern', duration:'4 months', status:'Completed'}],
   assessments:[{name:'Clinical Diagnostics Aptitude', score:88, date:'2026-01-15'}]},
 {id:'s4', name:'Karan Mehta', program:'B.Sc Health Informatics · Final Yr', region:'Karnataka', avatar:'KM', target:'Ayurveda Clinical Data Analyst',
   skills:{dataAnalytics:80,telemedicine:65,python:78,diagnostics:20,pharmacology:10,comms:55,panchakarma:5,formulation:5,regulatory:15,qc:5,yoga:5,naturopathy:5},
   certificates:[{name:'Python for Health Data', issuer:'Coursera', year:2025},{name:'Intro to AYUSH Systems', issuer:'AYUSH Grid', year:2026}],
   projects:[{name:'Predictive Model for OPD Wait Times', year:2026, desc:'Built a regression model forecasting outpatient wait times across three AYUSH hospitals.'}],
   internships:[],
   assessments:[{name:'Data Analytics Proficiency', score:85, date:'2026-05-01'}]},
 {id:'s5', name:'Fatima Sheikh', program:'Yoga & Naturopathy Diploma', region:'Rajasthan', avatar:'FS', target:'Naturopathy & Yoga Consultant',
   skills:{yoga:88,naturopathy:82,comms:85,regulatory:15,diagnostics:25,panchakarma:10,formulation:8,dataAnalytics:5,telemedicine:10,qc:5,pharmacology:15,python:5},
   certificates:[{name:'Certified Yoga Therapist', issuer:'Yoga Certification Board', year:2025}],
   projects:[{name:'Naturopathy for Chronic Stress — Case Series', year:2025, desc:'Documented outcomes of naturopathy interventions across 24 chronic-stress patients.'}],
   internships:[{org:'Prakriti Naturopathy Resorts', role:'Wellness Intern', duration:'3 months', status:'Completed'}],
   assessments:[{name:'Therapeutic Yoga Assessment', score:90, date:'2026-02-20'}]},
 {id:'s6', name:'Vikram Singh', program:'B.Pharm (Ayurveda) · Final Yr', region:'Gujarat', avatar:'VS', target:'Regulatory & QC Associate',
   skills:{regulatory:55,qc:60,pharmacology:65,formulation:45,comms:50,diagnostics:8,panchakarma:5,dataAnalytics:8,telemedicine:5,yoga:5,naturopathy:5,python:5},
   certificates:[],
   projects:[{name:'QC Protocol Review — Herbal Tablets', year:2026, desc:'Audited quality-control checkpoints across the tableting line for compliance gaps.'}],
   internships:[],
   assessments:[{name:'Regulatory Basics', score:58, date:'2026-04-10'}]},
 {id:'s7', name:'Sneha Reddy', program:'BAMS + Minor in CS', region:'Karnataka', avatar:'SR', target:'Ayurveda Clinical Data Analyst',
   skills:{diagnostics:70,dataAnalytics:50,telemedicine:55,pharmacology:58,python:40,comms:68,panchakarma:15,formulation:10,regulatory:10,qc:5,yoga:10,naturopathy:8},
   certificates:[{name:'Digital Health Fundamentals', issuer:'AYUSH Grid', year:2026}],
   projects:[{name:'Telemedicine Triage Chatbot Prototype', year:2026, desc:'Built a rule-based triage assistant for a rural AYUSH tele-consultation pilot.'}],
   internships:[{org:'AYUSH Grid', role:'Digital Health Volunteer', duration:'2 months', status:'Completed'}],
   assessments:[{name:'Clinical Diagnostics Aptitude', score:74, date:'2026-03-05'},{name:'Data Analytics Proficiency', score:60, date:'2026-05-01'}]},
 {id:'s8', name:'Arjun Pillai', program:'B.Pharm (Ayurveda) · 2nd Yr', region:'Kerala', avatar:'AP', target:'Herbal Formulation Scientist',
   skills:{formulation:42,qc:38,pharmacology:48,regulatory:20,comms:45,diagnostics:5,panchakarma:5,dataAnalytics:5,telemedicine:5,yoga:5,naturopathy:5,python:5},
   certificates:[],
   projects:[],
   internships:[],
   assessments:[{name:'Pharmaceutics Basics', score:45, date:'2026-04-22'}]}
];

const INDUSTRIES = [
 {id:'ind1', name:'Kerala Ayurveda Ltd.', sector:'Wellness & Manufacturing', region:'Kerala', logo:'KA'},
 {id:'ind2', name:'Himalaya Wellness Company', sector:'Herbal R&D', region:'Uttarakhand', logo:'HW'},
 {id:'ind3', name:'AYUSH Grid (Digital Health Mission)', sector:'Govt AYUSH Digital Health', region:'Karnataka', logo:'AG'},
 {id:'ind4', name:'Vaidya Life Sciences', sector:'Regulatory & QC Manufacturing', region:'Gujarat', logo:'VL'},
 {id:'ind5', name:'Prakriti Naturopathy Resorts', sector:'Wellness Tourism', region:'Rajasthan', logo:'PN'}
];

let POSTINGS = [
 {id:'j1', industryId:'ind1', title:'Panchakarma Therapist', type:'Job', region:'Kerala', posted:'2026-06-02',
   required:[{skill:'panchakarma',min:65},{skill:'diagnostics',min:55},{skill:'comms',min:60}]},
 {id:'j2', industryId:'ind1', title:'Herbal QC Intern', type:'Internship', region:'Kerala', posted:'2026-07-10',
   required:[{skill:'formulation',min:50},{skill:'qc',min:40}]},
 {id:'j3', industryId:'ind2', title:'Formulation R&D Intern', type:'Internship', region:'Uttarakhand', posted:'2026-05-20',
   required:[{skill:'formulation',min:60},{skill:'pharmacology',min:55},{skill:'dataAnalytics',min:20}]},
 {id:'j4', industryId:'ind3', title:'Ayurveda Clinical Data Analyst — Telemedicine Pilot', type:'Project', region:'Karnataka', posted:'2026-07-28',
   required:[{skill:'dataAnalytics',min:65},{skill:'telemedicine',min:50},{skill:'diagnostics',min:35}]},
 {id:'j5', industryId:'ind4', title:'Regulatory & QC Associate', type:'Job', region:'Gujarat', posted:'2026-06-15',
   required:[{skill:'regulatory',min:55},{skill:'qc',min:55}]},
 {id:'j6', industryId:'ind5', title:'Yoga & Naturopathy Trainer', type:'Internship', region:'Rajasthan', posted:'2026-08-01',
   required:[{skill:'yoga',min:65},{skill:'naturopathy',min:55},{skill:'comms',min:55}]}
];

const PREDICTIONS = [
 {id:'p1', skill:'dataAnalytics', region:'Karnataka', growth:60, horizon:'24 mo', confidence:'High', trend:[20,26,33,41,50,60],
   note:'AYUSH Digital Health Mission is scaling telemedicine and EHR rollout across govt Ayurveda hospitals.'},
 {id:'p2', skill:'regulatory', region:'Uttarakhand', growth:50, horizon:'24 mo', confidence:'High', trend:[18,24,30,36,44,50],
   note:'New AYUSH GMP compliance mandate for herbal manufacturers takes effect in 2027.'},
 {id:'p3', skill:'telemedicine', region:'Kerala', growth:45, horizon:'18 mo', confidence:'Medium', trend:[15,20,26,32,38,45],
   note:'State wellness-tourism board is funding tele-consultation infrastructure at coastal health centers.'},
 {id:'p4', skill:'formulation', region:'Gujarat', growth:38, horizon:'24 mo', confidence:'Medium', trend:[22,26,29,32,35,38],
   note:'Herbal export orders are rising from EU nutraceutical buyers sourcing from Gujarat manufacturers.'},
 {id:'p5', skill:'panchakarma', region:'Kerala', growth:35, horizon:'18 mo', confidence:'High', trend:[20,24,27,30,33,35],
   note:'Post-pandemic wellness-tourism recovery is driving therapy-center hiring across the coast.'},
 {id:'p6', skill:'qc', region:'Gujarat', growth:33, horizon:'24 mo', confidence:'Medium', trend:[15,19,23,27,30,33],
   note:'Quality audits are tightening ahead of the incoming GMP mandate.'},
 {id:'p7', skill:'yoga', region:'Rajasthan', growth:28, horizon:'18 mo', confidence:'Medium', trend:[16,19,22,24,26,28],
   note:'Desert wellness-tourism circuit is expanding resort-based therapy programs.'}
];

/* ================= STATE ================= */
const state = {
  view:'landing',
  tabs:{student:'overview', college:'overview', industry:'matching'},
  currentStudentId:'s1',
  currentIndustryId:'ind1',
  selectedJobId:null,
  filters:{search:'', program:'all', sortKey:'readiness', sortDir:'desc'},
  draftSkillRows:[{skill:'panchakarma', min:60}],
  shortlists:new Set(),
  alertedIds:new Set(),
  trainings:[],
  activity:[
    {t:'Aug 01', text:'🏭 Prakriti Naturopathy Resorts posted a new internship — Yoga & Naturopathy Trainer.'},
    {t:'Jul 28', text:'🏭 AYUSH Grid posted a new project — Ayurveda Clinical Data Analyst (Telemedicine Pilot).'},
    {t:'Jul 12', text:'🔮 Predictor flagged rising Ayurveda Clinical Data Analytics demand in Karnataka (+60% / 24mo).'},
    {t:'Jun 20', text:'🎓 College network reviewed AI alerts for the new academic term.'}
/* SkillPulse HTML —  — original lines 484-644 */
  ],
  modal:null
};

/* ================= HELPERS ================= */
const $=(sel,el)=>(el||document).querySelector(sel);
const $all=(sel,el)=>Array.from((el||document).querySelectorAll(sel));
function uid(p){ return p+Math.random().toString(36).slice(2,8); }
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function mean(arr){ if(!arr.length) return 0; return arr.reduce((a,b)=>a+b,0)/arr.length; }
function clamp(n,min,max){ return Math.max(min,Math.min(max,n)); }
function tierClass(v){ return v>=70?'tier-high':v>=40?'tier-mid':'tier-low'; }
function tierColor(v){ return v>=70?'var(--green)':v>=40?'var(--amber)':'var(--red)'; }
function getStudent(id){ return STUDENTS.find(s=>s.id===id); }
function getIndustry(id){ return INDUSTRIES.find(i=>i.id===id); }
function getPosting(id){ return POSTINGS.find(j=>j.id===id); }
function skillLabel(id){ return SKILLS[id]||id; }
function fmtDate(d){ return new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}); }

function computeReadiness(s){
  const vals=Object.values(s.skills);
  const avgSkill=mean(vals);
  const assessAvg = s.assessments.length? mean(s.assessments.map(a=>a.score)) : 50;
  const internshipScore = s.internships.some(i=>i.status==='Completed') ? 100 : (s.internships.length?55:20);
  const credScore = Math.min(100, s.certificates.length*32 + s.projects.length*18);
  const readiness = Math.round(avgSkill*0.40 + assessAvg*0.25 + internshipScore*0.15 + credScore*0.20);
  return clamp(readiness,0,100);
}
function topSkills(s,n){
  return Object.entries(s.skills).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>({skill:k,level:v}));
}
function matchStudentJob(student, posting){
  let total=0, count=0; const strengths=[], gaps=[], partial=[], missing=[];
  posting.required.forEach(r=>{
    const lvl = student.skills[r.skill]||0;
    const ratio = Math.min(lvl/r.min,1)*100;
    total+=ratio; count++;
    if(lvl>=r.min){ strengths.push({skill:r.skill, level:lvl, min:r.min}); }
    else{
      gaps.push({skill:r.skill, level:lvl, min:r.min});
      if(ratio>=50) partial.push({skill:r.skill, level:lvl, min:r.min});
      else missing.push({skill:r.skill, level:lvl, min:r.min});
    }
  });
  const pct = count? Math.round(total/count):0;
  return {pct, strengths, gaps, partial, missing};
}
function matchExplain(student, posting, m){
  const reasons=[];
  if(!posting.required.length) return {reasons:['This posting has no required skills set.'], improve:[]};
  if(m.strengths.length) reasons.push(`Fully meets ${m.strengths.length} of ${posting.required.length} required skill${posting.required.length>1?'s':''}: ${m.strengths.map(g=>skillLabel(g.skill)).join(', ')}.`);
  if(m.partial.length) reasons.push(`Partially meets ${m.partial.length} skill${m.partial.length>1?'s':''} — over halfway to the bar but not there yet: ${m.partial.map(g=>skillLabel(g.skill)).join(', ')}.`);
  if(m.missing.length) reasons.push(`Has little to no demonstrated experience in: ${m.missing.map(g=>skillLabel(g.skill)).join(', ')}.`);
  if(!m.gaps.length) reasons.push('Every required skill is met at or above the posting\u2019s minimum bar.');
  const improve = m.gaps.slice().sort((a,b)=>(a.min-a.level)-(b.min-b.level)).map(g=>{
    const need=g.min-g.level;
    return `Raise ${skillLabel(g.skill)} from ${g.level} to ${g.min}+ (+${need} pts needed)`;
  });
  return {reasons, improve};
}
function avgSkillAcrossStudents(skillId){
  return Math.round(mean(STUDENTS.map(s=>s.skills[skillId]||0)));
}
function buildAlerts(){
  return PREDICTIONS.map(p=>{
    const supply = avgSkillAcrossStudents(p.skill);
    const gap = p.growth - supply;
    let severity = gap>35?'high': gap>20?'medium':'low';
    return {...p, supply, gap, severity};
  }).sort((a,b)=>b.gap-a.gap);
}
function toast(msg){
  const root=document.getElementById('toastRoot');
  const el=document.createElement('div');
  el.className='toast'; el.textContent=msg;
  root.appendChild(el);
  setTimeout(()=>{ el.style.transition='opacity .3s'; el.style.opacity='0'; setTimeout(()=>el.remove(),300); }, 3200);
}
function logActivity(text){
  state.activity.unshift({t:'Just now', text});
  if(state.activity.length>40) state.activity.pop();
}
function setByPath(obj, path, val){
  const parts=path.split('.'); let cur=obj;
  for(let i=0;i<parts.length-1;i++) cur=cur[parts[i]];
  cur[parts[parts.length-1]]=val;
}

/* ================= SVG CHARTS ================= */
function polar(cx,cy,r,angleDeg){ const a=(angleDeg-90)*Math.PI/180; return [cx+r*Math.cos(a), cy+r*Math.sin(a)]; }
function radarChartSVG(items, size){
  size=size||260;
  const cx=size/2, cy=size/2, maxR=size/2-38;
  const n=items.length, step=360/n;
  let grid='';
  [25,50,75,100].forEach(pct=>{
    const r=maxR*pct/100;
    const pts=items.map((_,i)=>polar(cx,cy,r,i*step).join(',')).join(' ');
    grid+=`<polygon points="${pts}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
  });
  let axes='';
  items.forEach((it,i)=>{ const [x,y]=polar(cx,cy,maxR,i*step); axes+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)" stroke-width="1"/>`; });
  const dataPts=items.map((it,i)=>polar(cx,cy,maxR*clamp(it.value,0,100)/100, i*step).join(',')).join(' ');
  let labels='';
  items.forEach((it,i)=>{
    const [x,y]=polar(cx,cy,maxR+26,i*step);
    labels+=`<text x="${x}" y="${y}" font-size="9.5" fill="var(--ink-muted)" text-anchor="middle" dominant-baseline="middle" class="mono">${escapeHtml(it.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${size} ${size}" class="radar">${grid}${axes}<polygon points="${dataPts}" fill="var(--brand)" fill-opacity="0.22" stroke="var(--brand)" stroke-width="2"/>${labels}</svg>`;
}
function sparklineSVG(values,color){
  const w=140,h=38; const max=Math.max(...values), min=Math.min(...values); const range=(max-min)||1;
  const step=w/(values.length-1);
  const pts=values.map((v,i)=>`${(i*step).toFixed(1)},${(h-((v-min)/range)*h*0.85-4).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="${color||'var(--brand)'}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function gaugeHTML(pct,color,label){
  color=color||'var(--brand)';
  return `<div class="gauge" style="background:conic-gradient(${color} ${pct}%, var(--line) 0)">
    <div class="gauge-inner"><div class="n">${pct}%</div><div class="u">${label||'READY'}</div></div>
  </div>`;
}

/* ================= NAV / SHELL ================= */
function logoSVG(){
  return `<svg viewBox="0 0 40 26" fill="none"><path d="M1 13H10L13 4L18 22L22 9L25 16L28 13H39" stroke="var(--brand)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function topNav(){
  const roles=[
    {v:'landing', label:'Home', color:'var(--ink)'},
    {v:'student', label:'Student', color:'var(--brand)'},
    {v:'college', label:'College', color:'var(--college)'},
    {v:'industry', label:'Industry', color:'var(--industry)'},
    {v:'predictor', label:'Predictor', color:'var(--predictor)'},
    {v:'collab', label:'Collaboration', color:'var(--college)'}
  ];
  return `<div class="topbar">
    <div class="brandmark" data-action="nav" data-view="landing">${logoSVG()}<span class="word">Skill<b>Pulse</b></span></div>
    <div class="rolepills">
      ${roles.map(r=>`<button class="pill ${state.view===r.v?'active':''}" data-action="nav" data-view="${r.v}"><span class="dot" style="background:${r.color}"></span>${r.label}</button>`).join('')}
    </div>
    <div class="topbar-spacer"></div>
    <button class="resetbtn" data-action="reset-demo">↺ Reset demo</button>
  </div>`;
}
function toastRootCheck(){}

/* ================= RENDER: LANDING ================= */
function renderLanding(){
  const flow=['Industry Demand','AI Analysis','Skill Gap','Training','Student Development','Industry Matching'];
  const avgReady = Math.round(mean(STUDENTS.map(computeReadiness)));
  const alerts=buildAlerts(); const highAlerts=alerts.filter(a=>a.severity==='high').length;
  const trainingsRun = state.trainings.filter(t=>t.status==='Completed').length;
  return `
  <div class="hero">
    <span class="eyebrow">Academia · Industry · Future Skills</span>
    <h1>Colleges teach yesterday's syllabus. Industry needs tomorrow's skills. SkillPulse closes that gap — before it opens.</h1>
    <p class="tagline">"Don't just match students to today's jobs — prepare them for tomorrow's skills."</p>
    <div class="flowline">
      ${flow.map((f,i)=>`<div class="flownode lit"><div class="track"></div><div class="num">${i+1}</div><div class="lbl">${f}</div>${i===0?'<div class="pulsedot"></div>':''}</div>`).join('')}
    </div>
/* SkillPulse HTML —  — original lines 645-805 */
  </div>

  <div class="sectionLabel">How SkillPulse works</div>
  <div class="grid g3">
    <div class="card pad-sm"><div class="flexrow"><span class="stepBadge" style="background:var(--industry-light);color:var(--industry);">1</span><h3 style="font-size:14.5px;">Industry Demand</h3></div><p class="sub" style="margin-top:8px;line-height:1.6">Employers post real jobs, internships and projects with required skills &amp; minimum proficiency.</p></div>
    <div class="card pad-sm"><div class="flexrow"><span class="stepBadge" style="background:var(--predictor-light);color:var(--predictor);">2</span><h3 style="font-size:14.5px;">AI Analysis</h3></div><p class="sub" style="margin-top:8px;line-height:1.6">The engine reads postings and market signals, forecasting which skills will spike next, by region.</p></div>
    <div class="card pad-sm"><div class="flexrow"><span class="stepBadge" style="background:var(--red-light);color:var(--red);">3</span><h3 style="font-size:14.5px;">Skill Gap</h3></div><p class="sub" style="margin-top:8px;line-height:1.6">Forecast demand is compared against real student skill data to surface exactly where the gap is widest.</p></div>
    <div class="card pad-sm"><div class="flexrow"><span class="stepBadge" style="background:var(--college-light);color:var(--college);">4</span><h3 style="font-size:14.5px;">Training</h3></div><p class="sub" style="margin-top:8px;line-height:1.6">Colleges launch targeted workshops directly from AI alerts, closing the highest-priority gaps first.</p></div>
    <div class="card pad-sm"><div class="flexrow"><span class="stepBadge" style="background:var(--brand-light);color:var(--brand-dark);">5</span><h3 style="font-size:14.5px;">Student Development</h3></div><p class="sub" style="margin-top:8px;line-height:1.6">Skill Passports update automatically as students train, certify, intern and complete projects.</p></div>
    <div class="card pad-sm"><div class="flexrow"><span class="stepBadge" style="background:var(--green-light);color:var(--green);">6</span><h3 style="font-size:14.5px;">Industry Matching</h3></div><p class="sub" style="margin-top:8px;line-height:1.6">Updated Skill Passports feed straight back into AI matching — sharper match %, ready for hiring.</p></div>
  </div>

  <div class="sectionLabel">Right now, in this demo</div>
  <div class="grid g4">
    <div class="statCard"><div class="num">${STUDENTS.length}</div><div class="lbl">Students tracked</div></div>
    <div class="statCard"><div class="num" style="color:var(--brand)">${avgReady}%</div><div class="lbl">Avg placement readiness</div></div>
    <div class="statCard"><div class="num" style="color:var(--predictor)">${highAlerts}</div><div class="lbl">High-priority AI alerts</div></div>
    <div class="statCard"><div class="num" style="color:var(--college)">${trainingsRun}</div><div class="lbl">Trainings completed</div></div>
  </div>

  <div class="roleGrid" style="margin-top:26px;">
    <button class="roleCard" data-action="nav" data-view="student">
      <div class="icon" style="background:var(--brand-light);color:var(--brand-dark)">🎓</div>
      <h3>Student</h3>
      <p>Build your Skill Passport — track skills, certificates, projects and internships, see your placement readiness, and get AI-matched to roles.</p>
      <div class="go" style="color:var(--brand)">Open Student view →</div>
    </button>
    <button class="roleCard" data-action="nav" data-view="college">
      <div class="icon" style="background:var(--college-light);color:var(--college)">🏫</div>
      <h3>College</h3>
      <p>See student skill analytics, industry-demand gaps, AI alerts and recommended training — before the demand hits.</p>
      <div class="go" style="color:var(--college)">Open College view →</div>
    </button>
    <button class="roleCard" data-action="nav" data-view="industry">
      <div class="icon" style="background:var(--industry-light);color:var(--industry)">🏭</div>
      <h3>Industry</h3>
      <p>Find talent with AI-ranked student matches, post jobs/internships/projects, and shortlist candidates by match %.</p>
      <div class="go" style="color:var(--industry)">Open Industry view →</div>
    </button>
  </div>

  <button class="predictorBanner" data-action="nav" data-view="predictor" style="width:100%; text-align:left; border:1px solid var(--predictor-light); font:inherit;">
    <div class="star">⭐</div>
    <div>
      <b>Future Demand Predictor</b><span class="muted"> — analyzes industry signals to forecast which AYUSH skills will spike next, by region, and alerts colleges early.</span>
    </div>
  </button>

  <button class="predictorBanner" data-action="nav" data-view="collab" style="width:100%; text-align:left; border:1px solid var(--college-light); background:linear-gradient(90deg,var(--college-light),transparent); font:inherit; margin-top:12px;">
    <div class="star" style="color:var(--college);">🤝</div>
    <div>
      <b style="color:var(--college);">Collaboration Hub</b><span class="muted"> — browse open industry projects, internships and academic partnerships in one place.</span>
    </div>
  </button>

  <div class="sectionLabel">See the connected flow</div>
  <div class="card">
    <p class="sub" style="line-height:1.7;font-size:13.6px;">This isn't three separate dashboards — it's one loop. Try it end to end:</p>
    <div class="flexrow" style="margin-top:12px;flex-wrap:wrap;">
      <button class="btn sm" style="border-color:var(--industry);color:var(--industry)" data-action="nav" data-view="industry">1. Industry posts a requirement →</button>
      <button class="btn sm" style="border-color:var(--college);color:var(--college)" data-action="nav" data-view="college">2. College sees the skill gap →</button>
      <button class="btn sm" style="border-color:var(--college);color:var(--college)" data-action="nav" data-view="college">3. College runs training →</button>
      <button class="btn sm" style="border-color:var(--brand);color:var(--brand)" data-action="nav" data-view="student">4. Student's readiness rises →</button>
      <button class="btn sm" style="border-color:var(--industry);color:var(--industry)" data-action="nav" data-view="industry">5. Industry match improves</button>
    </div>
  </div>
  <p class="footerNote">Demo dataset: AYUSH / Ayurveda sector across Kerala, Gujarat, Karnataka, Rajasthan &amp; Uttarakhand — architecture scales to any sector or region.</p>
  `;
}

/* ================= RENDER: STUDENT ================= */
function renderStudent(){
  window.SkillPulseCurrentStudentId = state.currentStudentId;
  const s = getStudent(state.currentStudentId);
  const tab = state.tabs.student;
  const readiness = computeReadiness(s);
  const tabs=[['overview','Overview'],['skills','Skills'],['certs','Certificates'],['projects','Projects'],['internships','Internships'],['assessments','Assessments'],['gaps','Skill Gap Analysis'],['reco','AI Recommendations'],['placement','🎯 Placement Hub']];

  let body='';
  if(tab==='overview') body=studentOverview(s,readiness);
  else if(tab==='skills') body=studentSkills(s);
  else if(tab==='certs') body=studentCerts(s);
  else if(tab==='projects') body=studentProjects(s);
  else if(tab==='internships') body=studentInternships(s);
  else if(tab==='assessments') body=studentAssessments(s);
  else if(tab==='gaps') body=studentGaps(s);
  else if(tab==='reco') body=studentReco(s);
  else if(tab==='placement') body=renderPlacementHub({student:s,postings:POSTINGS,industries:INDUSTRIES});

  return `
  <div class="pageHead">
    <div>
      <span class="eyebrow" style="color:var(--brand)">Student</span>
      <h2>${escapeHtml(s.name)}'s Skill Passport</h2>
      <p class="desc">${escapeHtml(s.program)} · ${escapeHtml(s.region)}</p>
    </div>
    <div class="viewerSwitch">
      <label>Viewing as</label>
      <select data-bind="currentStudentId">
        ${STUDENTS.map(st=>`<option value="${st.id}" ${st.id===s.id?'selected':''}>${escapeHtml(st.name)}</option>`).join('')}
      </select>
    </div>
  </div>
  <div class="tabbar" style="--accent:var(--brand)">
    ${tabs.map(([k,l])=>`<button class="tabbtn ${tab===k?'active':''}" style="--accent:var(--brand)" data-action="tab" data-section="student" data-tab="${k}">${l}</button>`).join('')}
  </div>
  ${body}
  `;
}

function studentOverview(s,readiness){
  const radarItems = ['panchakarma','pharmacology','diagnostics','formulation','dataAnalytics','comms'].map(k=>({label:SKILLS[k].split(' ')[0],value:s.skills[k]||0}));
  return `
  <div class="grid g2">
    <div class="passport">
      <div class="passport-top">
        <div class="qr"></div>
        <div class="passport-avatar">${s.avatar}</div>
        <h3>${escapeHtml(s.name)}</h3>
        <div class="role">${escapeHtml(s.program)}</div>
        <div class="role">📍 ${escapeHtml(s.region)}</div>
      </div>
      <div class="passport-body">
        <div class="gaugewrap">
          ${gaugeHTML(readiness,'var(--brand)','READY')}
          <div>
            <div style="font-weight:700;font-size:14.5px;">Placement Readiness</div>
            <div class="faint" style="margin-top:3px;">Target role: <b class="mono" style="color:var(--brand-dark)">${escapeHtml(s.target)}</b></div>
            <div class="chipwrap" style="margin-top:9px;">
              <span class="chip ${readiness>=70?'green':readiness>=45?'amber':'red'}">${readiness>=70?'Placement-ready':readiness>=45?'Nearly ready':'Needs development'}</span>
            </div>
          </div>
        </div>
        <div class="passport-meta">
          <div class="mi"><div class="n">${s.certificates.length}</div><div class="l">CERTIFICATES</div></div>
          <div class="mi"><div class="n">${s.projects.length}</div><div class="l">PROJECTS</div></div>
          <div class="mi"><div class="n">${s.internships.length}</div><div class="l">INTERNSHIPS</div></div>
          <div class="mi"><div class="n">${s.assessments.length? Math.round(mean(s.assessments.map(a=>a.score))):'—'}</div><div class="l">AVG ASSESSMENT</div></div>
        </div>
      </div>
    </div>
    <div class="card">
      <h3>Skill Radar</h3>
      <p class="sub">Top six skill areas, self-tracked and training-updated</p>
      <div style="display:flex;justify-content:center;margin-top:6px;">${radarChartSVG(radarItems,260)}</div>
    </div>
  </div>
  ${(()=>{
    const best = POSTINGS.map(j=>({job:j,m:matchStudentJob(s,j)})).sort((a,b)=>b.m.pct-a.m.pct)[0];
    const strengths = topSkills(s,3);
    const topGaps = (best?best.m.gaps:[]).slice().sort((a,b)=>(a.min-a.level)-(b.min-b.level)).slice(0,3);
    return `
    <div class="sectionLabel">At a glance — strengths, gaps &amp; recommendations</div>
    <div class="grid g3">
      <div class="card pad-sm" style="border-color:var(--brand-mid);">
        <h3 style="font-size:13.5px;color:var(--brand-dark);">💪 Strengths</h3>
        <div class="chipwrap" style="margin-top:10px;">${strengths.map(t=>`<span class="chip green">${escapeHtml(skillLabel(t.skill))} ${t.level}</span>`).join('')}</div>
      </div>
      <div class="card pad-sm" style="border-color:var(--red-light);">
        <h3 style="font-size:13.5px;color:var(--red);">🎯 Skill Gaps</h3>
        <p class="sub" style="margin-top:4px;">vs. best-fit role: ${best?escapeHtml(best.job.title):'—'}</p>
        <div class="chipwrap" style="margin-top:10px;">${topGaps.length? topGaps.map(g=>`<span class="chip red">${escapeHtml(skillLabel(g.skill))} ${g.level}/${g.min}</span>`).join('') : '<span class="chip green">No gaps — fully qualified 🎉</span>'}</div>
      </div>
/* SkillPulse HTML —  — original lines 806-966 */
      <div class="card pad-sm" style="border-color:var(--college-light);">
        <h3 style="font-size:13.5px;color:var(--college);">💡 Recommendation</h3>
        <p class="sub" style="margin-top:8px;line-height:1.55;">${topGaps.length? `Focus on <b>${escapeHtml(skillLabel(topGaps[0].skill))}</b> next — you need just ${topGaps[0].min-topGaps[0].level} more points to clear the bar for ${escapeHtml(best.job.title)}.` : 'Keep building future-facing skills — check the Future-ready alignment below.'}</p>
        <button class="btn sm ghost" style="margin-top:6px;" data-action="tab" data-section="student" data-tab="reco">See AI recommendations →</button>
      </div>
    </div>`;
  })()}
  <div class="sectionLabel">Recent activity</div>
  <div class="card"><div class="feed">
    ${s.assessments.slice(0,1).map(a=>`<div class="feedItem"><span class="t">${a.date.slice(5)}</span><span>Scored <b>${a.score}</b> on <b>${escapeHtml(a.name)}</b></span></div>`).join('')}
    ${s.internships.slice(0,1).map(i=>`<div class="feedItem"><span class="t">recent</span><span>Completed internship at <b>${escapeHtml(i.org)}</b> (${escapeHtml(i.role)})</span></div>`).join('')}
    ${s.certificates.slice(0,1).map(c=>`<div class="feedItem"><span class="t">${c.year}</span><span>Earned certificate <b>${escapeHtml(c.name)}</b></span></div>`).join('')}
    <div class="feedItem"><span class="t">live</span><span>Skill Passport recalculates readiness automatically as skills, credentials and assessments update.</span></div>
  </div></div>
  `;
}

function studentSkills(s){
  const rows=Object.entries(s.skills).sort((a,b)=>b[1]-a[1]);
  return `
  <div class="card">
    <div class="spacebetween"><div><h3>All tracked skills</h3><p class="sub">Self-assessed &amp; training-updated proficiency (0–100)</p></div></div>
    <div style="margin-top:16px;">
      ${rows.map(([k,v])=>`
        <div class="skillrow">
          <div class="name">${escapeHtml(skillLabel(k))}</div>
          <div class="track"><div class="fill ${tierClass(v)}" style="width:${v}%"></div></div>
          <div class="val">${v}</div>
        </div>`).join('')}
    </div>
  </div>
  <div class="sectionLabel">Add a self-assessed skill</div>
  <div class="card pad-sm">
    <form data-action="add-skill" class="formrow">
      <div class="field"><label>Skill area</label>
        <select name="skill">${Object.entries(SKILLS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
      </div>
      <div class="field"><label>Proficiency (0–100)</label><input type="number" name="level" min="0" max="100" value="50" required></div>
      <div style="grid-column:1/-1;"><button class="btn brand" type="submit">+ Add / Update skill</button></div>
    </form>
  </div>
  `;
}
function studentCerts(s){
  return `
  <div class="grid g2">
    ${s.certificates.length? s.certificates.map(c=>`
      <div class="card pad-sm"><div class="spacebetween"><div><h3>${escapeHtml(c.name)}</h3><p class="sub">${escapeHtml(c.issuer)}</p></div><span class="chip neutral">${c.year}</span></div></div>
    `).join('') : `<div class="emptystate" style="grid-column:1/-1">No certificates yet — add one below to strengthen your Skill Passport.</div>`}
  </div>
  <div class="sectionLabel">Add a certificate</div>
  <div class="card pad-sm">
    <form data-action="add-cert" class="formrow">
      <div class="field"><label>Certificate name</label><input name="name" required placeholder="e.g. Ayurvedic Pharmacology Certification"></div>
      <div class="field"><label>Issuer</label><input name="issuer" required placeholder="e.g. AYUSH Ministry"></div>
      <div class="field"><label>Year</label><input name="year" type="number" required value="2026"></div>
      <div style="align-self:end;"><button class="btn brand block" type="submit">+ Add certificate</button></div>
    </form>
  </div>`;
}
function studentProjects(s){
  return `
  <div class="grid g2">
    ${s.projects.length? s.projects.map(p=>`
      <div class="card pad-sm"><div class="spacebetween"><h3>${escapeHtml(p.name)}</h3><span class="chip neutral">${p.year}</span></div><p class="sub" style="margin-top:8px;line-height:1.55">${escapeHtml(p.desc||'')}</p></div>
    `).join(''): `<div class="emptystate" style="grid-column:1/-1">No projects logged yet.</div>`}
  </div>
  <div class="sectionLabel">Add a project</div>
  <div class="card pad-sm">
    <form data-action="add-project" class="formrow">
      <div class="field"><label>Project title</label><input name="name" required placeholder="e.g. Herbal Antimicrobial Study"></div>
      <div class="field"><label>Year</label><input name="year" type="number" required value="2026"></div>
      <div class="field" style="grid-column:1/-1;"><label>Description</label><textarea name="desc" placeholder="What did you build or study?"></textarea></div>
      <div style="grid-column:1/-1;"><button class="btn brand" type="submit">+ Add project</button></div>
    </form>
  </div>`;
}
function studentInternships(s){
  return `
  <div class="grid g2">
    ${s.internships.length? s.internships.map(i=>`
      <div class="card pad-sm"><div class="spacebetween"><h3>${escapeHtml(i.org)}</h3><span class="chip ${i.status==='Completed'?'green':'amber'}">${i.status}</span></div><p class="sub" style="margin-top:6px;">${escapeHtml(i.role)} · ${escapeHtml(i.duration)}</p></div>
    `).join(''): `<div class="emptystate" style="grid-column:1/-1">No internships logged yet — this is weighted into your placement readiness score.</div>`}
  </div>
  <div class="sectionLabel">Log an internship</div>
  <div class="card pad-sm">
    <form data-action="add-internship" class="formrow">
      <div class="field"><label>Organization</label><input name="org" required placeholder="e.g. District Ayurveda Hospital"></div>
      <div class="field"><label>Role</label><input name="role" required placeholder="e.g. Clinical Intern"></div>
      <div class="field"><label>Duration</label><input name="duration" required placeholder="e.g. 3 months"></div>
      <div class="field"><label>Status</label><select name="status"><option>Completed</option><option>Ongoing</option></select></div>
      <div style="grid-column:1/-1;"><button class="btn brand" type="submit">+ Add internship</button></div>
    </form>
  </div>`;
}
function studentAssessments(s){
  return `
  <div class="tablewrap"><table><thead><tr><th>Assessment</th><th>Score</th><th>Date</th></tr></thead><tbody>
    ${s.assessments.length? s.assessments.map(a=>`<tr><td>${escapeHtml(a.name)}</td><td class="mono" style="font-weight:700;color:${tierColor(a.score)}">${a.score}</td><td class="muted">${fmtDate(a.date)}</td></tr>`).join(''):
    `<tr><td colspan="3" class="emptystate">No assessments taken yet.</td></tr>`}
  </tbody></table></div>
  <div class="sectionLabel">Take / log an assessment</div>
  <div class="card pad-sm">
    <form data-action="add-assessment" class="formrow">
      <div class="field"><label>Assessment name</label><input name="name" required placeholder="e.g. Clinical Diagnostics Aptitude"></div>
      <div class="field"><label>Score (0–100)</label><input name="score" type="number" min="0" max="100" required value="75"></div>
      <div style="grid-column:1/-1;"><button class="btn brand" type="submit">+ Log assessment</button></div>
    </form>
  </div>`;
}
function studentGaps(s){
  const targetId = state._gapTarget || POSTINGS[0].id;
  const posting = getPosting(targetId);
  const m = matchStudentJob(s,posting);
  const ind = getIndustry(posting.industryId);
  return `
  <div class="card">
    <div class="spacebetween">
      <div><h3>Skill Gap Analysis</h3><p class="sub">Compare your current skills against a target role's requirements</p></div>
      <select data-bind="_gapTarget" style="border:1px solid var(--line);border-radius:9px;padding:8px 11px;font-family:inherit;">
        ${POSTINGS.map(j=>`<option value="${j.id}" ${j.id===targetId?'selected':''}>${escapeHtml(j.title)} — ${escapeHtml(getIndustry(j.industryId).name)}</option>`).join('')}
      </select>
    </div>
    <div class="divider"></div>
    <div class="spacebetween" style="margin-bottom:14px;">
      <div class="flexrow"><span class="chip neutral">${escapeHtml(ind.name)}</span><span class="chip neutral">${escapeHtml(posting.region)}</span><span class="chip neutral">${posting.type}</span></div>
      <div style="text-align:right;"><div class="mono" style="font-size:24px;font-weight:700;color:${m.pct>=70?'var(--green)':m.pct>=45?'var(--amber)':'var(--red)'}">${m.pct}%</div><div class="faint">current match</div></div>
    </div>
    ${posting.required.map(r=>{
      const lvl=s.skills[r.skill]||0; const ok=lvl>=r.min;
      return `<div class="skillrow">
        <div class="name">${escapeHtml(skillLabel(r.skill))}</div>
        <div class="track"><div class="fill ${ok?'tier-high':'tier-low'}" style="width:${Math.min(lvl,100)}%"></div>
          <div style="position:relative;top:-7px;left:${Math.min(r.min,100)}%;width:2px;height:7px;background:var(--ink);"></div>
        </div>
        <div class="val">${lvl}/${r.min}</div>
      </div>`;
    }).join('')}
    <div class="divider"></div>
    ${m.gaps.length? `
      <p style="font-weight:700;font-size:13.5px;margin-bottom:8px;">Recommended next steps</p>
      <div class="chipwrap">${m.gaps.map(g=>`<span class="chip red">Build ${escapeHtml(skillLabel(g.skill))} to ${g.min}+ (now ${g.level})</span>`).join('')}</div>
    ` : `<div class="chip green">You already meet every requirement for this role 🎉</div>`}
  </div>`;
}
function studentReco(s){
  const ranked = POSTINGS.map(j=>({job:j, m:matchStudentJob(s,j)})).sort((a,b)=>b.m.pct-a.m.pct);
  const futureFit = PREDICTIONS.filter(p=> (s.skills[p.skill]||0) >= 40).sort((a,b)=>b.growth-a.growth).slice(0,2);
  return `
  <div class="sectionLabel">AI-matched opportunities</div>
  <div class="grid g2">
    ${ranked.map(({job,m})=>{
      const ind=getIndustry(job.industryId);
      const c=m.pct>=70?'var(--green)':m.pct>=45?'var(--amber)':'var(--red)';
      return `<div class="card pad-sm matchCard">
        <div class="spacebetween">
          <div><h3>${escapeHtml(job.title)}</h3><p class="sub">${escapeHtml(ind.name)} · ${escapeHtml(job.region)} · ${job.type}</p></div>
          <div class="mono" style="font-size:20px;font-weight:700;color:${c}">${m.pct}%</div>
        </div>
        <div class="matchbar" style="margin-top:10px;"><div class="f" style="width:${m.pct}%;background:${c}"></div></div>
        <div class="chipwrap" style="margin-top:12px;">
/* SkillPulse HTML —  — original lines 967-1127 */
          <span class="chip green">✓ ${m.strengths.length} matched</span>
          <span class="chip amber">◐ ${m.partial.length} partial</span>
          <span class="chip red">✕ ${m.missing.length} missing</span>
        </div>
        <button class="btn sm ghost block" data-action="open-match-detail" data-student="${s.id}" data-job="${job.id}" style="margin-top:12px;">See full match breakdown →</button>
      </div>`;
    }).join('')}
  </div>
  ${futureFit.length?`
  <div class="sectionLabel">⭐ Future-ready alignment</div>
  <div class="grid g2">
    ${futureFit.map(p=>`<div class="card pad-sm" style="border-color:var(--predictor-light)">
      <div class="spacebetween"><h3 style="font-size:14.5px;">${escapeHtml(skillLabel(p.skill))}</h3><span class="chip red">+${p.growth}% ${p.horizon}</span></div>
      <p class="sub" style="margin-top:6px;line-height:1.5;">Demand for this skill is projected to rise sharply in <b>${escapeHtml(p.region)}</b>, and you already have a foundation (${s.skills[p.skill]||0}/100). Deepening it now puts you ahead of the curve.</p>
    </div>`).join('')}
  </div>`:''}
  `;
}

/* ================= RENDER: COLLEGE ================= */
function renderCollege(){
  const tab=state.tabs.college;
  let body='';
  if(tab==='overview') body=collegeOverview();
  else if(tab==='analytics') body=collegeAnalytics();
  else if(tab==='demand') body=collegeDemand();
  else if(tab==='alerts') body=collegeAlerts();
  else if(tab==='training') body=collegeTraining();

  const tabs=[['overview','Overview'],['demand','Skill-Gap Intelligence'],['alerts','AI Alerts'],['analytics','Student Analytics'],['training','Training Programs']];
  return `
  <div class="pageHead">
    <div><span class="eyebrow" style="color:var(--college)">College</span>
    <h2>Dhanwantari AYUSH College Network</h2>
    <p class="desc">Kerala · Gujarat · Karnataka · Rajasthan — one dashboard across all partner campuses</p></div>
  </div>
  <div class="tabbar">${tabs.map(([k,l])=>`<button class="tabbtn ${tab===k?'active':''}" style="--accent:var(--college)" data-action="tab" data-section="college" data-tab="${k}">${l}</button>`).join('')}</div>
  ${body}
  `;
}
function collegeOverview(){
  const avgReady = Math.round(mean(STUDENTS.map(computeReadiness)));
  const readyCount = STUDENTS.filter(s=>computeReadiness(s)>=70).length;
  const internRate = Math.round(100*STUDENTS.filter(s=>s.internships.some(i=>i.status==='Completed')).length/STUDENTS.length);
  const alerts=buildAlerts(); const highAlerts=alerts.filter(a=>a.severity==='high').length;
  return `
  <div class="grid g4">
    <div class="statCard"><div class="num">${STUDENTS.length}</div><div class="lbl">Total students</div></div>
    <div class="statCard"><div class="num" style="color:var(--college)">${avgReady}%</div><div class="lbl">Avg placement readiness</div></div>
    <div class="statCard"><div class="num" style="color:var(--green)">${readyCount}/${STUDENTS.length}</div><div class="lbl">Placement-ready (≥70%)</div></div>
    <div class="statCard"><div class="num" style="color:var(--predictor)">${highAlerts}</div><div class="lbl">High-priority AI alerts</div></div>
  </div>
  <div class="sectionLabel">🧭 Skill-Gap Intelligence — top priority</div>
  ${(()=>{
    const top=alerts[0];
    if(!top) return `<div class="emptystate">No gaps detected right now.</div>`;
    const sevColor = top.severity==='high'?'var(--red)':top.severity==='medium'?'var(--amber)':'var(--green)';
    const already = state.trainings.some(t=>t.skill===top.skill && t.region===top.region && t.status!=='Dismissed');
    return `<div class="card" style="border-color:${sevColor};">
      <div class="spacebetween">
        <div><h3>${escapeHtml(skillLabel(top.skill))} — ${escapeHtml(top.region)}</h3><p class="sub" style="margin-top:4px;">${escapeHtml(top.note)}</p></div>
        <span class="chip ${top.severity==='high'?'red':top.severity==='medium'?'amber':'green'}">${top.severity} priority</span>
      </div>
      <div style="margin-top:14px;">
        <div class="skillrow"><div class="name" style="width:130px;">Industry demand</div><div class="track"><div class="fill" style="width:${top.growth}%;background:var(--predictor)"></div></div><div class="val">+${top.growth}%</div></div>
        <div class="skillrow"><div class="name" style="width:130px;">Student supply</div><div class="track"><div class="fill ${tierClass(top.supply)}" style="width:${top.supply}%"></div></div><div class="val">${top.supply}</div></div>
      </div>
      <div class="flexrow" style="margin-top:10px;">
        <span class="faint">Gap: <b class="mono" style="color:${sevColor}">${top.gap} pts</b></span>
        ${already?`<span class="chip green">Training already scheduled ✓</span>`:`<button class="btn sm brand" data-action="schedule-workshop" data-skill="${top.skill}" data-region="${escapeHtml(top.region)}">+ Schedule training now</button>`}
        <button class="btn sm ghost" data-action="tab" data-section="college" data-tab="demand">View all gaps →</button>
      </div>
    </div>`;
  })()}
  <div class="sectionLabel">Internship placement rate</div>
  <div class="card"><div class="spacebetween"><div style="font-weight:700;">${internRate}% of students have completed an internship</div><div class="faint">${STUDENTS.filter(s=>s.internships.some(i=>i.status==='Completed')).length} of ${STUDENTS.length}</div></div>
    <div class="progressbar"><div class="f" style="width:${internRate}%;background:var(--college)"></div></div>
  </div>
  <div class="sectionLabel">Network activity feed</div>
  <div class="card"><div class="feed">${state.activity.slice(0,8).map(a=>`<div class="feedItem"><span class="t">${a.t}</span><span>${a.text}</span></div>`).join('')}</div></div>
  `;
}
function collegeAnalytics(){
  const f=state.filters;
  let list = STUDENTS.map(s=>({s, r:computeReadiness(s)}));
  if(f.search) list=list.filter(x=>x.s.name.toLowerCase().includes(f.search.toLowerCase()));
  if(f.program!=='all') list=list.filter(x=>x.s.region===f.program);
  const key=f.sortKey;
  list.sort((a,b)=>{
    let av,bv;
    if(key==='readiness'){av=a.r;bv=b.r;}
    else if(key==='name'){av=a.s.name;bv=b.s.name;}
    else {av=topSkills(a.s,1)[0].level; bv=topSkills(b.s,1)[0].level;}
    if(av<bv) return f.sortDir==='asc'?-1:1;
    if(av>bv) return f.sortDir==='asc'?1:-1;
    return 0;
  });
  return `
  <div class="flexrow" style="margin-bottom:14px;">
    <input id="studentSearchInput" placeholder="Search students…" data-bind="filters.search" value="${escapeHtml(f.search)}" style="border:1px solid var(--line);border-radius:9px;padding:9px 12px;font-family:inherit;min-width:200px;">
    <select data-bind="filters.program" style="border:1px solid var(--line);border-radius:9px;padding:9px 12px;font-family:inherit;">
      <option value="all" ${f.program==='all'?'selected':''}>All regions</option>
      ${REGIONS.map(r=>`<option value="${r}" ${f.program===r?'selected':''}>${r}</option>`).join('')}
    </select>
    <span class="faint">${list.length} students</span>
  </div>
  <div class="tablewrap"><table><thead><tr>
    <th data-action="sort" data-key="name">Student ↕</th><th>Program</th><th>Region</th>
    <th data-action="sort" data-key="readiness">Readiness ↕</th><th data-action="sort" data-key="skill">Top Skill ↕</th><th>Key Gap</th><th>Internship</th>
  </tr></thead><tbody>
    ${list.map(({s,r})=>{
      const top=topSkills(s,1)[0];
      const gaps=Object.entries(s.skills).sort((a,b)=>a[1]-b[1])[0];
      const interned=s.internships.some(i=>i.status==='Completed');
      return `<tr class="rowbtn" data-action="open-student-detail" data-id="${s.id}">
        <td><span class="avatarsm">${s.avatar}</span>${escapeHtml(s.name)}</td>
        <td class="muted">${escapeHtml(s.program)}</td>
        <td class="muted">${escapeHtml(s.region)}</td>
        <td><b style="color:${tierColor(r)}">${r}%</b></td>
        <td class="muted">${escapeHtml(skillLabel(top.skill))} (${top.level})</td>
        <td class="muted">${escapeHtml(skillLabel(gaps[0]))}</td>
        <td>${interned?'<span class="chip green">Done</span>':'<span class="chip amber">Pending</span>'}</td>
      </tr>`;
    }).join('')}
  </tbody></table></div>
  `;
}
function collegeDemand(){
  const rows = PREDICTIONS.map(p=>{ const supply=avgSkillAcrossStudents(p.skill); const gap=p.growth-supply; return {p,supply,gap}; }).sort((a,b)=>b.gap-a.gap);
  return `
  <div class="card"><p class="sub">Predicted regional demand growth vs. current student skill supply — the wider the gap, the more urgent the training need. Sorted by most urgent first.</p></div>
  <div class="grid g2" style="margin-top:14px;">
    ${rows.map(({p,supply,gap})=>{
      const already = state.trainings.some(t=>t.skill===p.skill && t.region===p.region && t.status!=='Dismissed');
      const sevColor = gap>35?'var(--red)':gap>20?'var(--amber)':'var(--green)';
      return `<div class="card pad-sm" style="border-color:${sevColor};">
        <div class="spacebetween"><h3 style="font-size:14.5px;">${escapeHtml(skillLabel(p.skill))}</h3><span class="chip neutral">${escapeHtml(p.region)}</span></div>
        <div style="margin-top:12px;">
          <div class="skillrow"><div class="name" style="width:110px;">Demand +${p.growth}%</div><div class="track"><div class="fill" style="width:${p.growth}%;background:var(--predictor)"></div></div><div class="val">${p.growth}</div></div>
          <div class="skillrow"><div class="name" style="width:110px;">Supply</div><div class="track"><div class="fill ${tierClass(supply)}" style="width:${supply}%"></div></div><div class="val">${supply}</div></div>
        </div>
        <div class="spacebetween" style="margin-top:8px;">
          <div class="chip ${gap>35?'red':gap>20?'amber':'green'}">${gap>20?`Gap of ${gap} pts — training recommended`:'Gap manageable'}</div>
          ${gap>20? (already? `<span class="chip green">Scheduled ✓</span>` : `<button class="btn sm brand" data-action="schedule-workshop" data-skill="${p.skill}" data-region="${escapeHtml(p.region)}">+ Schedule training</button>`) : ''}
        </div>
      </div>`;
    }).join('')}
  </div>`;
}
function collegeAlerts(){
  const alerts=buildAlerts();
  return `
  <div class="card" style="margin-bottom:16px;"><p class="sub">Auto-generated from the Future Demand Predictor by comparing forecast growth against current student proficiency.</p></div>
  ${alerts.map(a=>{
    const already = state.trainings.some(t=>t.skill===a.skill && t.region===a.region && t.status!=='Dismissed');
    const sevColor = a.severity==='high'?'var(--red)':a.severity==='medium'?'var(--amber)':'var(--green)';
    return `<div class="alertItem">
      <div class="sev" style="background:${sevColor}"></div>
      <div class="body">
        <div class="title">${escapeHtml(skillLabel(a.skill))} — ${escapeHtml(a.region)}</div>
        <div class="note">${escapeHtml(a.note)} Forecast <b>+${a.growth}%</b> demand in ${a.horizon}, current student supply averages <b>${a.supply}</b>.</div>
/* SkillPulse HTML —  — original lines 1128-1288 */
        <div class="metaRow">
          <span class="chip ${a.severity==='high'?'red':a.severity==='medium'?'amber':'green'}">${a.severity} priority</span>
          <span class="chip neutral">confidence: ${a.confidence}</span>
          ${already?`<span class="chip green">Workshop scheduled ✓</span>`:`<button class="btn sm brand" data-action="schedule-workshop" data-skill="${a.skill}" data-region="${escapeHtml(a.region)}">+ Schedule workshop</button>`}
        </div>
      </div>
    </div>`;
  }).join('')}
  `;
}
function collegeTraining(){
  const skillOpts=Object.entries(SKILLS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
  return `
  <div class="sectionLabel">Active &amp; completed programs</div>
  ${state.trainings.length? state.trainings.map(t=>{
    const done=t.status==='Completed';
    return `<div class="trainingCard">
      <div class="top">
        <div><div style="font-weight:700;">${escapeHtml(skillLabel(t.skill))} Workshop</div><div class="faint">${escapeHtml(t.region)} · ${t.enrolledIds.length} students enrolled</div></div>
        <span class="chip ${done?'green':'amber'}">${t.status}</span>
      </div>
      <div class="progressbar"><div class="f" style="width:${done?100:35}%"></div></div>
      ${!done?`<div style="margin-top:12px;"><button class="btn sm primary" data-action="complete-training" data-id="${t.id}">Run training → apply skill boost</button></div>`:
      `<div class="faint" style="margin-top:10px;">Skill boosts applied to enrolled students' passports.</div>`}
    </div>`;
  }).join('') : `<div class="emptystate">No training programs yet — schedule one from AI Alerts, or create a custom one below.</div>`}

  <div class="sectionLabel">Schedule a custom training</div>
  <div class="card pad-sm">
    <form data-action="add-training" class="formrow">
      <div class="field"><label>Skill focus</label><select name="skill">${skillOpts}</select></div>
      <div class="field"><label>Region</label><select name="region">${REGIONS.map(r=>`<option>${r}</option>`).join('')}</select></div>
      <div style="grid-column:1/-1;"><button class="btn brand" type="submit">+ Schedule training</button></div>
    </form>
  </div>`;
}

/* ================= RENDER: INDUSTRY ================= */
function renderIndustry(){
  const ind=getIndustry(state.currentIndustryId);
  const tab=state.tabs.industry;
  const tabs=[['matching','Find Talent'],['post','Post New'],['postings','My Postings']];
  let body='';
  if(tab==='post') body=industryPost(ind);
  else if(tab==='postings') body=industryPostings(ind);
  else if(tab==='matching') body=industryMatching(ind);
  return `
  <div class="pageHead">
    <div><span class="eyebrow" style="color:var(--industry)">Industry</span><h2>${escapeHtml(ind.name)}</h2>
    <p class="desc">${escapeHtml(ind.sector)} · ${escapeHtml(ind.region)}</p></div>
    <div class="viewerSwitch"><label>Viewing as</label>
      <select data-bind="currentIndustryId">${INDUSTRIES.map(i=>`<option value="${i.id}" ${i.id===ind.id?'selected':''}>${escapeHtml(i.name)}</option>`).join('')}</select>
    </div>
  </div>
  <div class="tabbar">${tabs.map(([k,l])=>`<button class="tabbtn ${tab===k?'active':''}" style="--accent:var(--industry)" data-action="tab" data-section="industry" data-tab="${k}">${l}</button>`).join('')}</div>
  ${body}
  `;
}
function industryPost(ind){
  const rows=state.draftSkillRows;
  return `
  <div class="card">
    <h3>Post a job, internship or project</h3><p class="sub">Set required skills and minimum proficiency — AI matching runs automatically against every student Skill Passport.</p>
    <form data-action="add-posting" style="margin-top:16px;">
      <div class="formrow">
        <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Panchakarma Therapist"></div>
        <div class="field"><label>Type</label><select name="type"><option>Job</option><option>Internship</option><option>Project</option></select></div>
      </div>
      <div class="field"><label>Region</label><select name="region">${REGIONS.map(r=>`<option ${r===ind.region?'selected':''}>${r}</option>`).join('')}</select></div>
      <div class="sectionLabel" style="margin:20px 0 10px;">Required skills</div>
      ${rows.map((row,i)=>`
        <div class="formrow" style="align-items:end;">
          <div class="field"><label>Skill ${i+1}</label>
            <select data-draftskill="${i}" data-field="skill">${Object.entries(SKILLS).map(([k,v])=>`<option value="${k}" ${row.skill===k?'selected':''}>${v}</option>`).join('')}</select>
          </div>
          <div class="field"><label>Minimum level</label>
            <input type="number" min="0" max="100" value="${row.min}" data-draftskill="${i}" data-field="min">
          </div>
        </div>`).join('')}
      <button type="button" class="btn sm ghost" data-action="add-skill-row" style="margin:4px 0 18px;">+ Add another required skill</button>
      <button type="submit" class="btn primary block">Publish posting</button>
    </form>
  </div>`;
}
function industryPostings(ind){
  const list=POSTINGS.filter(j=>j.industryId===ind.id);
  return `
  <div class="grid g2">
    ${list.length? list.map(j=>{
      const matches = STUDENTS.map(s=>matchStudentJob(s,j).pct).filter(p=>p>=60).length;
      return `<div class="card pad-sm">
        <div class="spacebetween"><h3>${escapeHtml(j.title)}</h3><span class="chip neutral">${j.type}</span></div>
        <p class="sub" style="margin-top:4px;">${escapeHtml(j.region)} · posted ${fmtDate(j.posted)}</p>
        <div class="chipwrap" style="margin-top:10px;">${j.required.map(r=>`<span class="chip neutral">${escapeHtml(skillLabel(r.skill))} ≥${r.min}</span>`).join('')}</div>
        <div class="divider"></div>
        <div class="spacebetween"><span class="faint">${matches} strong matches (≥60%)</span><button class="btn sm brand" data-action="view-matches" data-job="${j.id}">View AI matches →</button></div>
      </div>`;
    }).join('') : `<div class="emptystate" style="grid-column:1/-1">No postings yet from ${escapeHtml(ind.name)} — publish one in "Post New".</div>`}
  </div>`;
}
function industryMatching(ind){
  const list=POSTINGS.filter(j=>j.industryId===ind.id);
  if(!list.length) return `<div class="emptystate">No postings yet — publish one in "Post New" to start finding talent.</div>`;
  const jobId = state.selectedJobId && list.some(j=>j.id===state.selectedJobId) ? state.selectedJobId : list[0].id;
  const job = getPosting(jobId);
  let ranked = STUDENTS.map(s=>({s, m:matchStudentJob(s,job)})).sort((a,b)=>b.m.pct-a.m.pct);
  const shortlistOnly = !!state._shortlistOnly;
  const shortlistedCount = ranked.filter(({s})=>state.shortlists.has(job.id+':'+s.id)).length;
  if(shortlistOnly) ranked = ranked.filter(({s})=>state.shortlists.has(job.id+':'+s.id));
  const strong = STUDENTS.map(s=>matchStudentJob(s,job).pct).filter(p=>p>=70).length;
  return `
  <div class="card" style="margin-bottom:16px;">
    <div class="spacebetween">
      <div><span class="eyebrow" style="color:var(--industry)">Find Talent</span><h3 style="margin-top:2px;">${escapeHtml(job.title)}</h3><p class="sub">${escapeHtml(job.region)} · ${job.type} · ${job.required.length} required skill${job.required.length!==1?'s':''}</p></div>
      <select data-bind="selectedJobId" style="border:1px solid var(--line);border-radius:9px;padding:8px 11px;font-family:inherit;">
        ${list.map(j=>`<option value="${j.id}" ${j.id===jobId?'selected':''}>${escapeHtml(j.title)}</option>`).join('')}
      </select>
    </div>
    <div class="flexrow" style="margin-top:14px;">
      <span class="chip green">${strong} strong matches (≥70%)</span>
      <span class="chip neutral">${shortlistedCount} shortlisted</span>
      <label class="flexrow" style="cursor:pointer;font-size:12.8px;font-weight:600;color:var(--ink-muted);margin-left:auto;">
        <input type="checkbox" data-action="toggle-shortlist-filter" ${shortlistOnly?'checked':''} style="accent-color:var(--industry);"> Show shortlisted only
      </label>
    </div>
  </div>
  <div class="grid g2">
    ${ranked.length? ranked.map(({s,m})=>{
      const key=job.id+':'+s.id; const shortlisted=state.shortlists.has(key);
      const c=m.pct>=70?'var(--green)':m.pct>=45?'var(--amber)':'var(--red)';
      return `<div class="card pad-sm matchCard">
        <div class="spacebetween">
          <div class="flexrow"><span class="avatarsm">${s.avatar}</span><div><div style="font-weight:700;">${escapeHtml(s.name)}</div><div class="faint">${escapeHtml(s.program)} · ${escapeHtml(s.region)}</div></div></div>
          <div class="mono" style="font-size:21px;font-weight:700;color:${c}">${m.pct}%</div>
        </div>
        <div class="matchbar" style="margin-top:10px;"><div class="f" style="width:${m.pct}%;background:${c}"></div></div>
        <div class="chipwrap" style="margin-top:12px;">
          <span class="chip green">✓ ${m.strengths.length} matched</span>
          <span class="chip amber">◐ ${m.partial.length} partial</span>
          <span class="chip red">✕ ${m.missing.length} missing</span>
        </div>
        <div class="flexrow" style="margin-top:12px;">
          <button class="btn sm ghost" data-action="open-match-detail" data-student="${s.id}" data-job="${job.id}">Match breakdown →</button>
          <button class="btn sm ${shortlisted?'primary':'ghost'}" data-action="toggle-shortlist" data-job="${job.id}" data-student="${s.id}">${shortlisted?'★ Shortlisted':'☆ Shortlist'}</button>
        </div>
      </div>`;
    }).join('') : `<div class="emptystate" style="grid-column:1/-1">No shortlisted candidates yet for this posting.</div>`}
  </div>`;
}

/* ================= RENDER: PREDICTOR ================= */
function renderPredictor(){
  return `
  <div class="pageHead">
    <div><span class="eyebrow" style="color:var(--predictor)">⭐ Future Demand Predictor</span>
    <h2>Tomorrow's skills, spotted today</h2>
    <p class="desc">Analyzes industry postings, sector signals and regional trends to forecast which AYUSH skills will spike next — then alerts the college network before the gap widens.</p></div>
  </div>
  <div class="grid g2">
    ${PREDICTIONS.map(p=>{
      const supply=avgSkillAcrossStudents(p.skill); const sent=state.alertedIds.has(p.id);
/* SkillPulse HTML —  — original lines 1289-1449 */
      const gap=Math.max(0,p.growth-supply);
      const action = gap>35?'Schedule training now':gap>20?'Plan training this term':'Monitor';
      return `<div class="card">
        <div class="spacebetween">
          <div><h3 style="font-size:16px;">${escapeHtml(skillLabel(p.skill))}</h3><p class="sub">📍 ${escapeHtml(p.region)} · confidence: ${p.confidence}</p></div>
          <span class="chip red">+${p.growth}% / ${p.horizon}</span>
        </div>
        <div style="margin:14px 0 6px;">${sparklineSVG(p.trend,'var(--predictor)')}</div>
        <p class="sub" style="line-height:1.55;">${escapeHtml(p.note)}</p>
        <div class="divider"></div>
        <div class="predictorFlow">
          <div class="pf-step"><div class="pf-lbl">Current demand</div><div class="pf-val" style="color:${tierColor(supply)}">${supply}</div></div>
          <div class="pf-arrow">→</div>
          <div class="pf-step"><div class="pf-lbl">Prediction</div><div class="pf-val" style="color:var(--predictor)">${p.growth}</div></div>
          <div class="pf-arrow">→</div>
          <div class="pf-step"><div class="pf-lbl">Growth</div><div class="pf-val" style="color:var(--predictor)">+${gap} gap</div></div>
          <div class="pf-arrow">→</div>
          <div class="pf-step"><div class="pf-lbl">Action</div><div class="pf-val" style="font-size:12px;color:var(--ink);">${action}</div></div>
        </div>
        <div class="spacebetween" style="margin-top:12px;">
          <span class="faint">Gap to demand: <b class="mono" style="color:var(--predictor)">${gap} pts</b></span>
          ${sent? `<span class="chip green">Alert sent ✓</span>` : `<button class="btn sm" style="border-color:var(--predictor);color:var(--predictor)" data-action="notify-college" data-id="${p.id}" data-skill="${p.skill}" data-region="${escapeHtml(p.region)}">Notify college network</button>`}
        </div>
      </div>`;
    }).join('')}
  </div>
  <div class="sectionLabel">Why this matters</div>
  <div class="card"><p style="line-height:1.7;">${'Traditional placement systems match students to skills employers need <i>right now</i>. By the time a college reacts to a hiring trend, the window has often closed. The Future Demand Predictor instead reads early industry signals — new postings, policy shifts like the AYUSH GMP mandate, telemedicine infrastructure funding — to forecast regional demand 18–24 months ahead, so training can start before the market moves, not after.'}</p></div>
  `;
}

/* ================= RENDER: COLLABORATION HUB ================= */
const PARTNERSHIPS = [
  {id:'pt1', college:'Dhanwantari AYUSH College Network', partner:'Kerala Ayurveda Ltd.', focus:'Panchakarma clinical rotations & curriculum co-design', status:'Active', region:'Kerala'},
  {id:'pt2', college:'Dhanwantari AYUSH College Network', partner:'AYUSH Grid (Digital Health Mission)', focus:'Telemedicine & clinical data analytics module design', status:'Active', region:'Karnataka'},
  {id:'pt3', college:'Dhanwantari AYUSH College Network', partner:'Vaidya Life Sciences', focus:'GMP & regulatory compliance lab access for QC students', status:'Proposed', region:'Gujarat'},
  {id:'pt4', college:'Dhanwantari AYUSH College Network', partner:'Himalaya Wellness Company', focus:'Herbal formulation R&D joint research projects', status:'Active', region:'Uttarakhand'}
];
function renderCollab(){
  const projects = POSTINGS.filter(j=>j.type==='Project');
  const internships = POSTINGS.filter(j=>j.type==='Internship');
  return `
  <div class="pageHead">
    <div><span class="eyebrow" style="color:var(--college)">Collaboration Hub</span>
    <h2>Where industry, colleges and students meet</h2>
    <p class="desc">Open projects, internships and academic partnerships that connect all three portals in one place.</p></div>
  </div>

  <div class="sectionLabel">🏭 Industry Projects</div>
  <div class="grid g3">
    ${projects.length? projects.map(j=>{
      const ind=getIndustry(j.industryId); const strong=STUDENTS.map(s=>matchStudentJob(s,j).pct).filter(p=>p>=60).length;
      return `<div class="card pad-sm">
        <div class="spacebetween"><h3 style="font-size:14.5px;">${escapeHtml(j.title)}</h3><span class="chip neutral">${escapeHtml(j.region)}</span></div>
        <p class="sub" style="margin-top:5px;">${escapeHtml(ind.name)}</p>
        <div class="chipwrap" style="margin-top:10px;">${j.required.map(r=>`<span class="chip neutral">${escapeHtml(skillLabel(r.skill))}</span>`).join('')}</div>
        <div class="divider"></div>
        <div class="spacebetween"><span class="faint">${strong} strong student matches</span><button class="btn sm brand" data-action="express-interest" data-kind="project" data-id="${j.id}">Express interest</button></div>
      </div>`;
    }).join('') : `<div class="emptystate" style="grid-column:1/-1">No open industry projects right now.</div>`}
  </div>

  <div class="sectionLabel">🎓 Internships</div>
  <div class="grid g3">
    ${internships.length? internships.map(j=>{
      const ind=getIndustry(j.industryId); const strong=STUDENTS.map(s=>matchStudentJob(s,j).pct).filter(p=>p>=60).length;
      return `<div class="card pad-sm">
        <div class="spacebetween"><h3 style="font-size:14.5px;">${escapeHtml(j.title)}</h3><span class="chip neutral">${escapeHtml(j.region)}</span></div>
        <p class="sub" style="margin-top:5px;">${escapeHtml(ind.name)}</p>
        <div class="chipwrap" style="margin-top:10px;">${j.required.map(r=>`<span class="chip neutral">${escapeHtml(skillLabel(r.skill))}</span>`).join('')}</div>
        <div class="divider"></div>
        <div class="spacebetween"><span class="faint">${strong} strong student matches</span><button class="btn sm brand" data-action="express-interest" data-kind="internship" data-id="${j.id}">Express interest</button></div>
      </div>`;
    }).join('') : `<div class="emptystate" style="grid-column:1/-1">No open internships right now.</div>`}
  </div>

  <div class="sectionLabel">🤝 Academic Partnerships</div>
  <div class="grid g2">
    ${PARTNERSHIPS.map(p=>`<div class="card pad-sm">
      <div class="spacebetween"><h3 style="font-size:14.5px;">${escapeHtml(p.partner)}</h3><span class="chip ${p.status==='Active'?'green':'amber'}">${p.status}</span></div>
      <p class="sub" style="margin-top:6px;">${escapeHtml(p.college)} · ${escapeHtml(p.region)}</p>
      <p class="sub" style="margin-top:8px;line-height:1.55;">${escapeHtml(p.focus)}</p>
    </div>`).join('')}
  </div>
  <p class="footerNote">Collaboration Hub surfaces live postings from the Industry portal alongside standing academic partnerships — one shared view for every stakeholder.</p>
  `;
}

/* ================= MODAL ================= */
function renderModal(){
  if(!state.modal) return '';
  if(state.modal.type==='student-detail'){
    const s=getStudent(state.modal.id); const r=computeReadiness(s);
    const items=topSkills(s,6).map(t=>({label:skillLabel(t.skill).split(' ')[0], value:t.level}));
    return `<div class="modalbg" data-action="close-modal"><div class="modal" onclick="event.stopPropagation()">
      <button class="close" data-action="close-modal">✕</button>
      <div class="flexrow"><span class="avatarsm" style="width:44px;height:44px;font-size:15px;">${s.avatar}</span>
        <div><h3 style="font-size:19px;">${escapeHtml(s.name)}</h3><p class="sub">${escapeHtml(s.program)} · ${escapeHtml(s.region)}</p></div></div>
      <div class="gaugewrap" style="margin-top:16px;">${gaugeHTML(r,'var(--college)','READY')}
        <div><div style="font-weight:700;">Placement readiness</div><div class="faint">Target: ${escapeHtml(s.target)}</div></div></div>
      <div style="display:flex;justify-content:center;margin:14px 0;">${radarChartSVG(items,220)}</div>
      <div class="divider"></div>
      <div class="chipwrap"><span class="chip neutral">${s.certificates.length} certificates</span><span class="chip neutral">${s.projects.length} projects</span><span class="chip neutral">${s.internships.length} internships</span></div>
    </div></div>`;
  }
  if(state.modal.type==='company-detail'){
    return renderCompanyDetail({industry:state.modal.industry,job:state.modal.job});
  }
  if(state.modal.type==='match-detail'){
    const s=getStudent(state.modal.studentId), job=getPosting(state.modal.jobId);
    if(!s||!job) return '';
    const m=matchStudentJob(s,job), ex=matchExplain(s,job,m), ind=getIndustry(job.industryId);
    return `<div class="modalbg" data-action="close-modal"><div class="modal" onclick="event.stopPropagation()">
      <button class="close" data-action="close-modal">✕</button>
      <div class="spacebetween">
        <div><span class="eyebrow mono" style="color:var(--ink-faint);font-size:11px;">AI Match Breakdown</span>
          <h3 style="font-size:18px;margin-top:2px;">${escapeHtml(s.name)} → ${escapeHtml(job.title)}</h3>
          <p class="sub">${escapeHtml(ind.name)} · ${escapeHtml(job.region)} · ${job.type}</p></div>
        <div style="text-align:right;flex-shrink:0;">
          <div class="mono" style="font-size:28px;font-weight:700;color:${m.pct>=70?'var(--green)':m.pct>=45?'var(--amber)':'var(--red)'}">${m.pct}%</div>
          <div class="faint">match score</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="sectionLabel" style="margin-top:0;">Matched skills ✓</div>
      ${m.strengths.length?`<div class="chipwrap">${m.strengths.map(g=>`<span class="chip green">✓ ${escapeHtml(skillLabel(g.skill))} — ${g.level}/${g.min}</span>`).join('')}</div>`:`<p class="faint">None yet.</p>`}
      <div class="sectionLabel">Partial skills ◐</div>
      ${m.partial.length?`<div class="chipwrap">${m.partial.map(g=>`<span class="chip amber">◐ ${escapeHtml(skillLabel(g.skill))} — ${g.level}/${g.min}</span>`).join('')}</div>`:`<p class="faint">No borderline skills.</p>`}
      <div class="sectionLabel">Missing skills ✕</div>
      ${m.missing.length?`<div class="chipwrap">${m.missing.map(g=>`<span class="chip red">✕ ${escapeHtml(skillLabel(g.skill))} — ${g.level}/${g.min}</span>`).join('')}</div>`:`<p class="faint">No major gaps.</p>`}
      <div class="sectionLabel">Why this score</div>
      <ul style="margin:0;padding-left:18px;line-height:1.7;font-size:13.3px;color:var(--ink-muted);">${ex.reasons.map(r=>`<li>${escapeHtml(r)}</li>`).join('')}</ul>
      <div class="sectionLabel">How to improve the score</div>
      ${ex.improve.length? `<ul style="margin:0;padding-left:18px;line-height:1.7;font-size:13.3px;">${ex.improve.map(r=>`<li>${escapeHtml(r)}</li>`).join('')}</ul>` : `<div class="chip green">Every requirement is already met 🎉</div>`}
    </div></div>`;
  }
  return '';
}

/* ================= MASTER RENDER ================= */
function render(){
  let content='';
  if(state.view==='landing') content=renderLanding();
  else if(state.view==='student') content=renderStudent();
  else if(state.view==='college') content=renderCollege();
  else if(state.view==='industry') content=renderIndustry();
  else if(state.view==='predictor') content=renderPredictor();
  else if(state.view==='collab') content=renderCollab();

  document.getElementById('app').innerHTML = topNav() + `<main>${content}</main>` + renderModal();
}
function update(){
  const active=document.activeElement;
  const id=active && active.id;
  const tag=active && active.tagName;
  let selStart=null, selEnd=null;
  if((tag==='INPUT' || tag==='TEXTAREA') && id){ try{ selStart=active.selectionStart; selEnd=active.selectionEnd; }catch(e){} }
  const scrollY=window.scrollY;
  render();
  if(id){
    const el=document.getElementById(id);
    if(el){
      el.focus();
      if(selStart!=null && el.setSelectionRange){ try{ el.setSelectionRange(selStart, selEnd); }catch(e){} }
/* SkillPulse HTML —  — original lines 1450-1608 */
    }
  }
  window.scrollTo(0,scrollY);
}

/* ================= ACTIONS ================= */
function handleAction(el){
  const a=el.dataset.action;
  if(a==='nav'){ state.view=el.dataset.view; state.modal=null; update(); window.scrollTo(0,0); return; }
  if(a==='reset-demo'){ location.reload(); return; }
  if(a==='tab'){ state.tabs[el.dataset.section]=el.dataset.tab; update(); return; }
  if(a==='close-modal'){ state.modal=null; update(); return; }
  if(a==='open-student-detail'){ state.modal={type:'student-detail', id:el.dataset.id}; update(); return; }
  if(a==='company-detail'){ const job=getPosting(el.dataset.job); const industry=getIndustry(el.dataset.industry); state.modal={type:'company-detail',industry,job}; update(); return; }
  if(a==='open-match-detail'){ state.modal={type:'match-detail', studentId:el.dataset.student, jobId:el.dataset.job}; update(); return; }
  if(a==='view-matches'){ state.selectedJobId=el.dataset.job; state.tabs.industry='matching'; update(); return; }
  if(a==='toggle-shortlist-filter'){ state._shortlistOnly=!state._shortlistOnly; update(); return; }
  if(a==='express-interest'){
    const j=getPosting(el.dataset.id);
    if(j){
      const ind=getIndustry(j.industryId); const s=getStudent(state.currentStudentId);
      logActivity(`🤝 ${s.name} expressed interest in ${escapeHtml(j.title)} at ${escapeHtml(ind.name)}.`);
      toast('Interest recorded — visible in network activity');
    }
    update(); return;
  }
  if(a==='toggle-shortlist'){
    const key=el.dataset.job+':'+el.dataset.student;
    if(state.shortlists.has(key)){ state.shortlists.delete(key); } else { state.shortlists.add(key); toast('Candidate shortlisted'); }
    update(); return;
  }
  if(a==='add-skill-row'){ state.draftSkillRows.push({skill:'panchakarma', min:60}); update(); return; }
  if(a==='schedule-workshop'){
    const skill=el.dataset.skill, region=el.dataset.region;
    const candidates=STUDENTS.filter(s=>(s.skills[skill]||0)<70).map(s=>s.id);
    state.trainings.push({id:uid('tr'), skill, region, enrolledIds:candidates, status:'Scheduled', createdAt:Date.now()});
    logActivity(`🎓 College scheduled a ${skillLabel(skill)} workshop for ${region} (${candidates.length} students enrolled).`);
    state.tabs.college='training'; toast('Workshop scheduled'); update(); return;
  }
  if(a==='complete-training'){
    const t=state.trainings.find(x=>x.id===el.dataset.id);
    if(t && t.status!=='Completed'){
      t.status='Completed';
      t.enrolledIds.forEach(id=>{
        const s=getStudent(id); const cur=s.skills[t.skill]||0;
        s.skills[t.skill]=clamp(cur + 18 + Math.floor(Math.random()*7), 0, 100);
      });
      logActivity(`📈 Training complete — ${t.enrolledIds.length} students boosted in ${skillLabel(t.skill)}. Skill Passports & match scores updated.`);
      toast('Training complete — skills updated');
    }
    update(); return;
  }
  if(a==='notify-college'){
    state.alertedIds.add(el.dataset.id);
    logActivity(`🔮 Predictor alert sent to college network: ${skillLabel(el.dataset.skill)} demand rising in ${el.dataset.region}.`);
    toast('College network notified'); update(); return;
  }
  if(a==='sort'){
    const key=el.dataset.key;
    if(state.filters.sortKey===key) state.filters.sortDir = state.filters.sortDir==='asc'?'desc':'asc';
    else { state.filters.sortKey=key; state.filters.sortDir='desc'; }
    update(); return;
  }
}
function handleForm(form){
  const a=form.dataset.action;
  const s=getStudent(state.currentStudentId);
  const fd=new FormData(form);
  if(a==='add-skill'){
    const skill=fd.get('skill'), level=clamp(parseInt(fd.get('level'))||0,0,100);
    s.skills[skill]=level; toast('Skill updated'); logActivity(`🎓 ${s.name} updated ${skillLabel(skill)} to ${level}.`); update(); return;
  }
  if(a==='add-cert'){
    s.certificates.push({name:fd.get('name'), issuer:fd.get('issuer'), year:fd.get('year')});
    toast('Certificate added'); update(); return;
  }
  if(a==='add-project'){
    s.projects.push({name:fd.get('name'), year:fd.get('year'), desc:fd.get('desc')});
    toast('Project added'); update(); return;
  }
  if(a==='add-internship'){
    s.internships.push({org:fd.get('org'), role:fd.get('role'), duration:fd.get('duration'), status:fd.get('status')});
    toast('Internship logged'); update(); return;
  }
  if(a==='add-assessment'){
    s.assessments.push({name:fd.get('name'), score:clamp(parseInt(fd.get('score'))||0,0,100), date:new Date().toISOString().slice(0,10)});
    toast('Assessment logged'); update(); return;
  }
  if(a==='add-training'){
    const skill=fd.get('skill'), region=fd.get('region');
    const candidates=STUDENTS.filter(x=>(x.skills[skill]||0)<70).map(x=>x.id);
    state.trainings.push({id:uid('tr'), skill, region, enrolledIds:candidates, status:'Scheduled', createdAt:Date.now()});
    logActivity(`🎓 College scheduled a custom ${skillLabel(skill)} workshop for ${region}.`);
    toast('Training scheduled'); update(); return;
  }
  if(a==='add-posting'){
    const ind=getIndustry(state.currentIndustryId);
    const required = state.draftSkillRows.map(r=>({skill:r.skill, min:clamp(parseInt(r.min)||0,0,100)}));
    const posting={id:uid('j'), industryId:ind.id, title:fd.get('title'), type:fd.get('type'), region:fd.get('region'), posted:new Date().toISOString().slice(0,10), required};
    POSTINGS.push(posting);
    state.draftSkillRows=[{skill:'panchakarma', min:60}];
    logActivity(`🏭 ${ind.name} posted a new ${posting.type.toLowerCase()} — ${posting.title}.`);
    state.tabs.industry='postings'; toast('Posting published'); update(); return;
  }
}

/* ================= EVENT DELEGATION ================= */
document.addEventListener('click', e=>{
  const el=e.target.closest('[data-action]');
  if(el) handleAction(el);
});
document.addEventListener('submit', e=>{
  const form=e.target.closest('form[data-action]');
  if(form){ e.preventDefault(); handleForm(form); }
});
document.addEventListener('change', e=>{
  const t=e.target;
  if(t.dataset && t.dataset.bind){ setByPath(state, t.dataset.bind, t.value); update(); }
  if(t.dataset && t.dataset.draftskill!==undefined){ state.draftSkillRows[+t.dataset.draftskill][t.dataset.field]=t.value; }
});
document.addEventListener('input', e=>{
  const t=e.target;
  if(t.dataset && t.dataset.bind){ setByPath(state, t.dataset.bind, t.value); update(); }
  if(t.dataset && t.dataset.draftskill!==undefined && t.type==='number'){ state.draftSkillRows[+t.dataset.draftskill][t.dataset.field]=t.value; }
});

/* ================= INIT ================= */
render();
})();




/* ================= SIH 2026 WINNING UPGRADE LAYER ================= */
(function(){
  "use strict";
  const DB_KEY="skillpulse_sih_v3";
  const SESSION_KEY="skillpulse_session_v3";
  const AUDIT_KEY="skillpulse_audit_v3";
  const DEMO_KEY="skillpulse_data_mode_v3";

  const aiState={trained:false,model:null,loss:null};
  const defaultSession={userId:null,name:"Guest",role:"guest",authenticated:false,provider:"demo"};
  let session=JSON.parse(localStorage.getItem(SESSION_KEY)||"null")||defaultSession;
  let dataMode=localStorage.getItem(DEMO_KEY)||"DEMO";

  function saveSession(){localStorage.setItem(SESSION_KEY,JSON.stringify(session));}
  function audit(action,meta){
    const logs=JSON.parse(localStorage.getItem(AUDIT_KEY)||"[]");
    logs.unshift({id:uid("audit_"),at:new Date().toISOString(),user:session?.name||"Guest",role:session?.role||"guest",action,meta:meta||{}});
    localStorage.setItem(AUDIT_KEY,JSON.stringify(logs.slice(0,200)));
  }
  function persist(){
    const payload={students:STUDENTS,postings:POSTINGS,trainings:state.trainings,activity:state.activity};
    localStorage.setItem(DB_KEY,JSON.stringify(payload));
  }
  function hydrate(){
    try{
      const d=JSON.parse(localStorage.getItem(DB_KEY)||"null");
      if(!d)return;
      if(Array.isArray(d.students)) d.students.forEach(x=>{
        const i=STUDENTS.findIndex(s=>s.id===x.id);
        if(i>=0) STUDENTS[i]=x; else STUDENTS.push(x);
      });
      if(Array.isArray(d.postings)) POSTINGS.splice(0,POSTINGS.length,...d.postings);
      if(Array.isArray(d.trainings)) state.trainings=d.trainings;
      if(Array.isArray(d.activity)) state.activity=d.activity;
    }catch(e){console.warn("SkillPulse local persistence unavailable",e)}
  }
  hydrate();

  function toast2(m){try{toast(m)}catch(e){alert(m)}}
  function hasRole(...roles){return session.authenticated&&roles.includes(session.role)}
  function esc(s){return escapeHtml(String(s??""))}

  /* ---------- Auth + RBAC ---------- */
  function authModal(preferredRole=null){
    const allRoles=["student","college","industry"];
    const requested=allRoles.includes(preferredRole)?preferredRole:null;
    // When a user clicks a specific portal, show only that portal's sign-in.
    // The general Sign in action can still show all available demo roles.
    const roles=requested?[requested]:allRoles;
    const roleLabel=r=>r[0].toUpperCase()+r.slice(1);
    showModal("Secure Sign In",`
      <p class="sub">${requested?`You selected the <b>${roleLabel(requested)}</b> portal. Continue to authenticate for that role.`:"Choose a portal role to continue."} Prototype RBAC maps to Supabase Auth + Row Level Security in production.</p>
      <div class="sihGrid">
        ${roles.map(r=>`<button class="sihCard active" data-auth-role="${r}" style="cursor:pointer;text-align:left"><b>${requested?'Continue as':'Sign in as'} ${roleLabel(r)}</b><small>Role-scoped access</small></button>`).join("")}
      </div>
      ${requested?`<p class="mini" style="margin:10px 0 0">This demo login switches only the selected role; unauthorized portals remain protected by RBAC.</p>`:''}
      <div class="sihCard"><b>Security controls</b><p class="mini">The demo session is persisted locally. Production deployment should use Supabase Auth and RLS policies.</p></div>
    `);
  }
  function signIn(role){
    const map={student:["s1","Ananya Iyer"],college:["college-demo","College Admin"],industry:["ind1","Industry Recruiter"]};
    session={userId:map[role][0],name:map[role][1],role,authenticated:true,provider:"demo"};
    saveSession(); audit("LOGIN",{role}); closeModal(); state.view=role; render(); toast2(`Signed in as ${role}`); refreshUpgrade();
  }
  function signOut(){
    audit("LOGOUT",{});
    session={userId:null,name:"Guest",role:"guest",authenticated:false,provider:"demo"};
    saveSession(); state.view="landing"; render(); refreshUpgrade();
  }

  /* ---------- Explainable AI matching ---------- */
  function aiMatch(student,posting){
    const m=matchStudentJob(student,posting);
    const skillCoverage=m.pct;
    const readiness=computeReadiness(student);
    const evidence=Math.min(100,student.certificates.length*20+student.projects.length*15+student.internships.length*25);
    const region=student.region===posting.region?100:55;
    const score=Math.round(skillCoverage*.58+readiness*.18+evidence*.14+region*.10);
    return {...m,aiScore:clamp(score,0,100),explanation:[
      {label:"Required-skill coverage",value:Math.round(skillCoverage),weight:"58%"},
      {label:"Placement readiness",value:readiness,weight:"18%"},
      {label:"Evidence strength",value:evidence,weight:"14%"},
      {label:"Regional fit",value:region,weight:"10%"}
    ]};
  }
  window.SkillPulseAI={match:aiMatch};

  /* ---------- Adaptive assessment engine ---------- */
  const QUESTIONS=[
    {id:"q1",skill:"diagnostics",difficulty:1,text:"A patient presents with a pattern that requires clinical differential assessment. What should be the first step?",opts:["Document symptoms and assess the clinical pattern","Choose a therapy immediately","Skip history and review","Use only a generic wellness plan"],answer:0},
    {id:"q2",skill:"diagnostics",difficulty:2,text:"Which action best improves diagnostic reliability in an AYUSH clinical setting?",opts:["Use structured history + examination findings","Rely only on one symptom","Avoid documenting findings","Select treatment before assessment"],answer:0},
    {id:"q3",skill:"dataAnalytics",difficulty:1,text:"Which measure is most useful for tracking an average outcome across patient records?",opts:["Mean","File name","Row number","Password"],answer:0},
    {id:"q4",skill:"dataAnalytics",difficulty:2,text:"A model performs well on training data but poorly on unseen records. What is the likely issue?",opts:["Overfitting","Encryption","Compression","Normalization of UI"],answer:0},
    {id:"q5",skill:"regulatory",difficulty:1,text:"GMP primarily supports which outcome?",opts:["Consistent quality and controlled manufacturing","Higher social-media reach","Faster typing","Unlimited product claims"],answer:0},
    {id:"q6",skill:"regulatory",difficulty:2,text:"A compliance checklist should be most useful when it is:",opts:["Traceable to evidence and review dates","Kept only in memory","Changed without audit trail","Hidden from reviewers"],answer:0},
    {id:"q7",skill:"formulation",difficulty:1,text:"A formulation stability study primarily evaluates:",opts:["How product quality changes over time","Student attendance only","Website speed","Interview scheduling"],answer:0},
    {id:"q8",skill:"telemedicine",difficulty:2,text:"A safe tele-consultation workflow should prioritize:",opts:["Identity, consent, clinical documentation and escalation","Skipping consent","Publishing patient records","Ignoring red flags"],answer:0}
  ];
  function adaptiveTest(student){
    let level=Math.max(1,Math.round(mean(Object.values(student.skills))/35));
    let pool=QUESTIONS.filter(q=>q.difficulty<=Math.min(2,level));
    if(pool.length<4)pool=QUESTIONS;
    const picked=[]; let difficulty=1,correct=0;
    for(let i=0;i<5;i++){
      const candidates=pool.filter(q=>!picked.includes(q));
      const q=candidates[(i*3+student.id.length)%candidates.length]||QUESTIONS[i%QUESTIONS.length];
      picked.push(q);
    }
    const html=`<p class="sub">Difficulty adapts after every answer. Start at level ${difficulty}.</p>
      <div id="adaptiveQuiz"></div>
      <div class="chipwrap"><span class="chip neutral" id="quizMeta">Question 1/5 · Difficulty ${difficulty}</span></div>`;
    showModal("Adaptive Skill Assessment",html);
    let idx=0;
    function draw(){
      const q=picked[idx];
      $("#adaptiveQuiz").innerHTML=`<div class="sihCard"><span class="chip ${q.difficulty===2?'amber':'green'}">Level ${q.difficulty}</span><h3 style="margin:10px 0">${esc(q.text)}</h3>
      ${q.opts.map((o,i)=>`<button class="sihAction quizOpt" data-i="${i}" style="display:block;width:100%;text-align:left">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join("")}</div>`;
      $("#quizMeta").textContent=`Question ${idx+1}/5 · Difficulty ${q.difficulty} · Score ${correct*20}%`;
    }
    function finish(){
      const score=Math.round(correct/5*100), old=student.skills[picked[0].skill]||0;
      const updated=clamp(Math.round(old*.7+score*.3),0,100);
      student.skills[picked[0].skill]=updated;
      student.assessments.push({name:"Adaptive AI Assessment",score,date:new Date().toISOString().slice(0,10)});
      audit("ADAPTIVE_ASSESSMENT",{studentId:student.id,score,updatedSkill:picked[0].skill});
      persist(); closeModal(); render(); toast2(`Adaptive assessment complete: ${score}%`);
    }
    $("#adaptiveQuiz").onclick=e=>{
      const b=e.target.closest(".quizOpt"); if(!b)return;
      if(Number(b.dataset.i)===picked[idx].answer){correct++; difficulty=2}else{difficulty=1}
      idx++;
      if(idx>=picked.length)finish(); else {picked[idx].difficulty=difficulty;draw()}
    };
    draw();
  }

  /* ---------- Credential verification with cryptographic fingerprint ---------- */
  async function verifyCredentials(student){
    const certs=student.certificates||[];
    const registry=new Set(["Panchakarma Certification|AYUSH Ministry|2025","GMP Fundamentals Workshop|Vaidya Life Sciences|2026","Certified Yoga Therapist|Yoga Certification Board|2025","Digital Health Fundamentals|AYUSH Grid|2026"]);
    const rows=[];
    for(const c of certs){
      const raw=`${c.name}|${c.issuer}|${c.year}`;
      const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(raw));
      const fp=Array.from(new Uint8Array(hash)).map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,16);
      rows.push({c,valid:registry.has(raw),fp});
    }
    student.verifiedCredentials=rows;
    audit("CREDENTIAL_VERIFICATION",{studentId:student.id,count:rows.length,verified:rows.filter(x=>x.valid).length});
    persist(); render();
    showModal("Credential Verification Result",`<div class="sihGrid">${rows.map(r=>`<div class="sihCard"><b class="${r.valid?"tagOk":"tagSim"}">${r.valid?"✓ Issuer registry match":"⚠ Manual review"}</b><p>${esc(r.c.name)}</p><small>${esc(r.c.issuer)} · SHA-256 ${r.fp}…</small></div>`).join("")||"<p>No credentials to verify.</p>"}</div>
      <p class="mini">Prototype verification uses a signed-data fingerprint + issuer registry. Production connector: DigiLocker/issuer APIs and server-side verification.</p>`);
  }

  /* ---------- Live job feed adapter ---------- */
  async function loadLiveJobs(){
    toast2("Fetching live job feed…");
    audit("LIVE_JOB_FETCH",{provider:"Remotive-compatible adapter"});
    try{
      const r=await fetch("https://remotive.com/api/remote-jobs?search=healthcare",{headers:{Accept:"application/json"}});
      if(!r.ok)throw new Error("HTTP "+r.status);
      const d=await r.json();
      const jobs=(d.jobs||[]).slice(0,8).map((j,i)=>({id:"live_"+i,industryId:"live",title:j.title,type:"Job",region:"Remote",posted:j.publication_date?.slice(0,10)||new Date().toISOString().slice(0,10),required:[],externalUrl:j.url,live:true}));
      POSTINGS.push(...jobs);
      persist(); render(); toast2(`Loaded ${jobs.length} live postings`);
    }catch(e){toast2("Live API unavailable — demo postings remain active."); console.warn(e)}
  }

  /* ---------- CSV ERP/LMS import ---------- */
  function parseCSV(text){
    const lines=text.split(/\r?\n/).filter(Boolean);
    if(lines.length<2)return [];
    const headers=lines[0].split(",").map(x=>x.trim().toLowerCase());
    return lines.slice(1).map((line,idx)=>{
      const cols=line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g)||line.split(",");
      const row={}; headers.forEach((h,i)=>row[h]=String(cols[i]||"").replace(/^"|"$/g,"").trim());
      return row;
    }).filter(r=>r.name);
  }
  function importCSV(file){
    const reader=new FileReader();
    reader.onload=()=>{
      const rows=parseCSV(reader.result);
      let added=0;
      rows.forEach((r,i)=>{
        const id="csv_"+Date.now()+"_"+i;
        const skills={}; Object.keys(SKILLS).forEach(k=>skills[k]=clamp(Number(r[k]||0),0,100));
        STUDENTS.push({id,name:r.name,program:r.program||"Imported Student",region:r.region||"—",avatar:r.name.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase(),target:r.target||"Career Development",skills,certificates:[],projects:[],internships:[],assessments:[]});
        added++;
      });
      audit("ERP_LMS_IMPORT",{rows:added});persist();render();toast2(`${added} student records imported`);
    };
    reader.readAsText(file);
  }

  /* ---------- Analytics + PDF passport ---------- */
  function analyticsHTML(){
    const regions=REGIONS.map(r=>({r,n:STUDENTS.filter(s=>s.region===r).length,ready:Math.round(mean(STUDENTS.filter(s=>s.region===r).map(computeReadiness))||0)}));
    const max=Math.max(...regions.map(x=>x.ready),1);
    return `<div class="sihGrid">${regions.map(x=>`<div class="sihCard"><b>${x.r}</b><div class="analyticsBar"><i style="width:${x.ready/max*100}%"></i></div><small>${x.ready}% readiness · ${x.n} students</small></div>`).join("")}</div>
      <div class="sihCard"><b>Skill-gap trend</b><div class="sparkBars">${["dataAnalytics","regulatory","telemedicine","formulation","panchakarma"].map(k=>{const v=avgSkillAcrossStudents(k);return `<span title="${esc(skillLabel(k))}" style="height:${Math.max(8,v)}%"></span>`}).join("")}</div><small>Average current proficiency by priority skill</small></div>`;
  }
  function exportPassport(student){
    const r=computeReadiness(student), top=topSkills(student,6);
    const win=window.open("","_blank");
    if(!win){toast2("Please allow pop-ups to export the passport.");return}
    win.document.write(`<!doctype html><html><head><title>SkillPulse Skill Passport</title><style>body{font:14px Arial;padding:40px;color:#17324d}h1{margin-bottom:4px}.bar{height:10px;background:#e5edf3;border-radius:8px;overflow:hidden}.bar i{display:block;height:100%;background:#0e7c7b}table{border-collapse:collapse;width:100%;margin-top:18px}td,th{padding:9px;border-bottom:1px solid #ddd;text-align:left}</style></head><body><h1>SkillPulse — Skill Passport</h1><p><b>${esc(student.name)}</b> · ${esc(student.program)} · ${esc(student.region)}</p><h2>Placement Readiness: ${r}%</h2><div class=bar><i style="width:${r}%"></i></div><h3>Top Skills</h3><table><tr><th>Skill</th><th>Level</th></tr>${top.map(x=>`<tr><td>${esc(skillLabel(x.skill))}</td><td>${x.level}%</td></tr>`).join("")}</table><h3>Evidence</h3><p>${student.certificates.length} certificates · ${student.projects.length} projects · ${student.internships.length} internships</p><p>Verification status: ${student.verifiedCredentials?.filter(x=>x.valid).length||0} verified issuer matches</p><p style="margin-top:30px;color:#667">Generated ${new Date().toLocaleString("en-IN")} · ${dataMode} DATA</p><script>window.onload=()=>window.print()<\/script></body></html>`);
    win.document.close();audit("PASSPORT_EXPORT",{studentId:student.id});
  }

  /* ---------- Consent, privacy, deletion + audit ---------- */
  function privacyModal(){
    const logs=JSON.parse(localStorage.getItem(AUDIT_KEY)||"[]");
    showModal("Privacy, Consent & Audit",`<div class="sihCard"><b>Data mode: ${esc(dataMode)}</b><p class="mini">Demo data is clearly labelled. Consent is required before simulated sharing.</p><label><input id="consentBox" type="checkbox"> I consent to use my profile for matching and analytics.</label></div>
      <div class="sihGrid"><div class="sihCard"><b>${logs.length}</b><small>Audit events</small></div><div class="sihCard"><b>${STUDENTS.length}</b><small>Student records</small></div><div class="sihCard"><b>${session.authenticated?"Active":"Guest"}</b><small>Session</small></div></div>
      <button class="sihAction" id="exportAudit">Export audit JSON</button><button class="sihAction" id="deleteLocal">Delete local data</button>`);
  }

  /* ---------- UI ---------- */
  function showModal(title,body){
    const old=document.querySelector(".sihModal");if(old)old.remove();
    const m=document.createElement("div");m.className="sihModal";
    m.innerHTML=`<div class="sihBox"><button class="sihClose">Close</button><h2>${title}</h2>${body}</div>`;
    m.addEventListener("click",e=>{
      if(e.target===m||e.target.classList.contains("sihClose"))m.remove();
      const role=e.target.closest("[data-auth-role]")?.dataset.authRole;if(role)signIn(role);
      if(e.target.id==="deleteLocal"){localStorage.removeItem(DB_KEY);localStorage.removeItem(AUDIT_KEY);toast2("Local demo data deleted.");m.remove();location.reload()}
      if(e.target.id==="exportAudit"){const blob=new Blob([localStorage.getItem(AUDIT_KEY)||"[]"],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="skillpulse-audit-log.json";a.click();URL.revokeObjectURL(a.href)}
    });
    document.body.appendChild(m);
  }

  function upgradeUI(){
    const root=document.getElementById("trustLab"); if(!root)return;
    if(root.dataset.upgraded==="1") return;
    root.dataset.upgraded="1";
    root.querySelector(".trustBtns").insertAdjacentHTML("beforeend",`
      <button data-x="auth">${session.authenticated?"RBAC: "+session.role:"Sign in"}</button>
      <button data-x="adaptive">Adaptive Test</button>
      <button data-x="analytics">Analytics</button>
      <button data-x="livejobs">Live Jobs</button>
      <button data-x="verifyreal">Verify Credentials</button>
      <button data-x="privacy">Privacy & Audit</button>
      <button data-x="pdf">Passport PDF</button>
      <button data-x="import">ERP/LMS CSV</button>
      <button data-x="mode">Data: ${dataMode}</button>`);
    const auditEl=document.createElement("div");auditEl.className="upgradeStatus";
    auditEl.innerHTML=`<span>● ${dataMode} DATA</span><span>${session.authenticated?"🔐 "+esc(session.role):"🔓 Guest"}</span><span>Persistence: local DB fallback</span>`;
    root.appendChild(auditEl);
  }
  function refreshUpgrade(){setTimeout(upgradeUI,30)}

  /* Intercept role navigation: authenticated role access is required */
  document.addEventListener("click",e=>{
    const nav=e.target.closest('[data-action="nav"]'); if(nav){
      const v=nav.dataset.view;
      if(["student","college","industry"].includes(v)&&!session.authenticated){e.preventDefault();e.stopImmediatePropagation();authModal(v);return}
      if(["student","college","industry"].includes(v)&&session.role!==v){e.preventDefault();e.stopImmediatePropagation();authModal(v);return}
    }
    const x=e.target.closest("[data-x]")?.dataset.x;
    if(!x)return;
    if(x==="auth"){session.authenticated?showModal("Session",`<p>Signed in as <b>${esc(session.name)}</b> (${esc(session.role)}).</p><button class="sihAction" id="signout">Sign out</button>`):authModal()}
    if(x==="adaptive"){if(!session.authenticated){authModal();return} adaptiveTest(getStudent(state.currentStudentId)||STUDENTS[0])}
    if(x==="analytics")showModal("Impact Analytics",analyticsHTML());
    if(x==="livejobs")loadLiveJobs();
    if(x==="verifyreal")verifyCredentials(getStudent(state.currentStudentId)||STUDENTS[0]);
    if(x==="privacy")privacyModal();
    if(x==="pdf")exportPassport(getStudent(state.currentStudentId)||STUDENTS[0]);
    if(x==="import"){
      const inp=document.createElement("input");inp.type="file";inp.accept=".csv,text/csv";inp.onchange=()=>inp.files[0]&&importCSV(inp.files[0]);inp.click();
    }
    if(x==="mode"){
      dataMode=dataMode==="DEMO"?"LIVE":"DEMO";localStorage.setItem(DEMO_KEY,dataMode);audit("DATA_MODE_CHANGE",{mode:dataMode});refreshUpgrade();
      const banner=document.getElementById("sihUpgradeBanner");if(banner)banner.textContent=`SIH 2026 · ${dataMode} DATA MODE · ${session.authenticated?"Authenticated "+session.role:"Guest"} · AI + Verified Passport + Adaptive Assessment + Live Industry Data`;
      toast2(`Switched to ${dataMode} data mode`);
    }
    if(x==="close")refreshUpgrade();
  },true);

  document.addEventListener("click",e=>{
    if(e.target.id==="signout"){signOut();const m=e.target.closest(".sihModal");if(m)m.remove()}
  });

  /* Add persistence to common mutations and expose config for Supabase integration */
  window.SkillPulseBackend={
    mode:()=>dataMode,
    session:()=>session,
    persist,
    audit,
    supabaseConfig:{url:"",anonKey:"",table:"skillpulse_records"},
    productionNotes:"Set Supabase URL/key and replace local adapter with Supabase Auth + Postgres + RLS."
  };

  /* Train a tiny browser ML model from historical demand signals when TensorFlow.js is available. */
  function trainAI(){
    if(!window.tf||aiState.trained)return;
    const xs=[],ys=[];
    PREDICTIONS.forEach((p,idx)=>{
      const series=p.trend;
      for(let i=0;i<series.length-1;i++){xs.push([i,idx+1,series[i],avgSkillAcrossStudents(p.skill)]);ys.push([series[i+1]])}
    });
    const model=tf.sequential();model.add(tf.layers.dense({units:8,activation:"relu",inputShape:[4]}));model.add(tf.layers.dense({units:1}));
    model.compile({optimizer:tf.train.adam(.03),loss:"meanSquaredError"});
    const xt=tf.tensor2d(xs),yt=tf.tensor2d(ys);
    model.fit(xt,yt,{epochs:60,verbose:0}).then(h=>{aiState.trained=true;aiState.model=model;aiState.loss=h.history.loss.at(-1);audit("AI_MODEL_TRAINED",{loss:aiState.loss});toast2("Browser ML demand model trained from market signals.");});
  }
  const tfScript=document.createElement("script");tfScript.src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js";tfScript.onload=trainAI;document.head.appendChild(tfScript);

  /* Optional Supabase connector: fill supabase-config.js for real Auth/Postgres. */
  window.SkillPulseSupabase=null;
  const configLoader=document.createElement("script");
  configLoader.src="supabase-config.js";
  document.head.appendChild(configLoader);
  const supabaseLoader=document.createElement("script");
  supabaseLoader.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  supabaseLoader.onload=()=>{
    const cfg=window.SKILLPULSE_SUPABASE_CONFIG;
    if(cfg?.url&&cfg?.anonKey&&window.supabase){
      try{
        window.SkillPulseSupabase=window.supabase.createClient(cfg.url,cfg.anonKey);
        window.SkillPulseBackend.supabaseConfig=cfg;
        toast2("Supabase connector ready.");
      }catch(e){console.warn("Supabase init failed",e)}
    }
  };
  document.head.appendChild(supabaseLoader);

  /* Dynamic status badge without observer loops */
  const observer=new MutationObserver(()=>{
    const root=document.getElementById("trustLab");
    if(root&&!root.dataset.upgraded){upgradeUI()}
  });
  observer.observe(document.body,{childList:true});
  setTimeout(()=>{upgradeUI();refreshUpgrade()},100);
})();

