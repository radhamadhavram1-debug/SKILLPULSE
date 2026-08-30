import { calculateMatch } from './ai-matching.js';

const COMPANY_DETAILS = {
  ind1: { size:'1,000+ employees', about:'Ayurveda wellness and healthcare organization with clinical and product operations.', workMode:'On-site / Hybrid', website:'https://example.com' },
  ind2: { size:'5,000+ employees', about:'Herbal healthcare company with research, formulation and wellness teams.', workMode:'On-site / Hybrid', website:'https://example.com' },
  ind3: { size:'Public digital health mission', about:'Digital health ecosystem supporting AYUSH services, technology and data initiatives.', workMode:'Hybrid / Project-based', website:'https://example.com' },
  ind4: { size:'250+ employees', about:'Life-sciences organization focused on formulation, quality and regulatory operations.', workMode:'On-site / Hybrid', website:'https://example.com' },
  ind5: { size:'100+ employees', about:'Wellness organization combining yoga, naturopathy and hospitality services.', workMode:'On-site', website:'https://example.com' }
};

const OPPORTUNITY_META = {
  j1:{ location:'Kochi, Kerala', workMode:'On-site', compensation:'₹25,000–₹35,000 / month', duration:'Full-time', deadline:'30 Sep 2026', description:'Deliver supervised Panchakarma therapy and support clinical assessment and patient communication.' },
  j2:{ location:'Kerala', workMode:'Hybrid', compensation:'₹10,000–₹15,000 / month', duration:'3 months', deadline:'15 Oct 2026', description:'Support herbal product quality checks, documentation and formulation workflows.' },
  j3:{ location:'Uttarakhand', workMode:'Hybrid', compensation:'₹12,000–₹18,000 / month', duration:'6 months', deadline:'20 Oct 2026', description:'Assist formulation R&D, pharmacology analysis and stability-study documentation.' },
  j4:{ location:'Bengaluru, Karnataka', workMode:'Hybrid', compensation:'₹20,000–₹30,000 / month', duration:'4 months', deadline:'25 Sep 2026', description:'Work on clinical data and telemedicine analytics for an AYUSH digital-health pilot.' },
  j5:{ location:'Ahmedabad, Gujarat', workMode:'On-site', compensation:'₹30,000–₹45,000 / month', duration:'Full-time', deadline:'10 Oct 2026', description:'Support regulatory documentation, GMP compliance and quality-control activities.' },
  j6:{ location:'Jaipur, Rajasthan', workMode:'On-site', compensation:'₹15,000–₹22,000 / month', duration:'6 months', deadline:'05 Oct 2026', description:'Deliver yoga and naturopathy sessions and support wellness-program operations.' }
};

function esc(v){ return String(v??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
function score(job, student){
  const required=job.required||[];
  if(!required.length) return {pct:72,strengths:[],partial:[],missing:[],gaps:[]};
  let total=0, strengths=[], partial=[], missing=[], gaps=[];
  required.forEach(r=>{ const level=Number(student.skills?.[r.skill]||0), min=Number(r.min||0); const ratio=Math.min(100,(level/Math.max(min,1))*100); total+=ratio; const item={skill:r.skill,level,min}; if(level>=min){strengths.push(item)} else if(level>=min*.65){partial.push(item)} else {missing.push(item)} if(level<min) gaps.push(item); });
  return {pct:Math.round(total/required.length),strengths,partial,missing,gaps};
}
function label(skill, skills){ return skills?.[skill] || skill.replace(/([A-Z])/g,' $1'); }

export function renderPlacementHub({student, postings, industries}){
  const ranked = postings.map(job=>({job,m:score(job,student)})).sort((a,b)=>b.m.pct-a.m.pct);
  const top = ranked.slice(0,6);
  return `
    <div class="placementHero">
      <div><span class="eyebrow" style="color:var(--brand)">Student · Placement Hub</span>
      <h2>Find opportunities that fit your skills</h2>
      <p class="desc">See company details, required skills, your explainable match, skill gaps and the application path — all in one place.</p></div>
      <span class="chip brandchip">${top.length} opportunities</span>
    </div>
    <div class="grid g3 placementStats">
      <div class="statCard"><div class="num">${top.filter(x=>x.m.pct>=70).length}</div><div class="lbl">Strong matches (70%+)</div></div>
      <div class="statCard"><div class="num">${top.filter(x=>x.m.gaps.length===0).length}</div><div class="lbl">Requirement-ready</div></div>
      <div class="statCard"><div class="num">${new Set(top.map(x=>x.job.industryId)).size}</div><div class="lbl">Companies matched</div></div>
    </div>
    <div class="sectionLabel">Recommended for you</div>
    <div class="grid g2">
      ${top.map(({job,m})=>placementCard(job,m,industries)).join('')}
    </div>
    <div class="sectionLabel">How SkillPulse decides</div>
    <div class="card placementExplain">
      <div class="placementFlow"><span>Verified skills</span><b>→</b><span>Assessment evidence</span><b>→</b><span>Required skills</span><b>→</b><span>Match + gaps</span><b>→</b><span>Apply</span></div>
      <p class="sub" style="margin-top:10px">Your score is explainable: matched, partial and missing skills are shown instead of a black-box percentage.</p>
    </div>`;
}

function placementCard(job,m,industries){
  const ind=industries.find(x=>x.id===job.industryId) || {name:'Live employer',sector:'External opportunity',region:job.region,logo:'EX'};
  const meta=OPPORTUNITY_META[job.id] || {location:job.region,workMode:'See employer listing',compensation:'See employer listing',duration:'See employer listing',deadline:'See employer listing',description:'Opportunity imported from a live job feed.'};
  const c=m.pct>=70?'var(--green)':m.pct>=45?'var(--amber)':'var(--red)';
  const apply=job.externalUrl || `https://www.google.com/search?q=${encodeURIComponent(job.title+' '+ind.name+' application')}`;
  return `<article class="card opportunityCard">
    <div class="spacebetween"><div><div class="companyMini">${esc(ind.logo||'EX')}</div><div class="opTitle"><h3>${esc(job.title)}</h3><p class="sub">${esc(ind.name)} · ${esc(ind.sector||'')} · ${esc(job.type)}</p></div></div><div class="matchScore" style="color:${c}">${m.pct}%<small>match</small></div></div>
    <p class="opDesc">${esc(meta.description)}</p>
    <div class="opMeta"><span>📍 ${esc(meta.location)}</span><span>💼 ${esc(meta.workMode)}</span><span>💰 ${esc(meta.compensation)}</span><span>⏳ ${esc(meta.duration)}</span><span>📅 ${esc(meta.deadline)}</span></div>
    <div class="matchbar"><div class="f" style="width:${m.pct}%;background:${c}"></div></div>
    <div class="chipwrap" style="margin-top:10px"><span class="chip green">✓ ${m.strengths.length} matched</span><span class="chip amber">◐ ${m.partial.length} partial</span><span class="chip red">✕ ${m.missing.length} missing</span></div>
    <div class="sectionMini">Required skills</div>
    <div class="chipwrap">${job.required.length ? job.required.map(r=>`<span class="chip ${m.strengths.some(x=>x.skill===r.skill)?'green':m.gaps.some(x=>x.skill===r.skill)?'red':'amber'}">${esc(r.skill)} · ${r.min}+</span>`).join('') : '<span class="chip neutral">Requirements supplied by external feed</span>'}</div>
    ${m.gaps.length?`<div class="gapCallout"><b>Improve to increase your match:</b> ${m.gaps.slice(0,3).map(g=>`${esc(g.skill)} (${g.level}/${g.min})`).join(' · ')}</div>`:'<div class="readyCallout">✓ You currently meet every listed requirement.</div>'}
    <div class="opActions"><button class="btn sm ghost" data-action="company-detail" data-industry="${esc(job.industryId)}" data-job="${esc(job.id)}">🏢 View Company</button><button class="btn sm ghost" data-action="open-match-detail" data-student="${esc(window.SkillPulseCurrentStudentId||'s1')}" data-job="${esc(job.id)}">Why this match?</button><a class="btn sm brand" href="${esc(apply)}" target="_blank" rel="noopener noreferrer">Apply / Open listing ↗</a></div>
  </article>`;
}

export function renderCompanyDetail({industry,job}){
  const meta=COMPANY_DETAILS[industry?.id]||{}; const op=OPPORTUNITY_META[job?.id]||{};
  return `<div class="modalbg" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true" aria-label="Company details" onclick="event.stopPropagation()">
    <div class="spacebetween"><div><span class="eyebrow" style="color:var(--industry)">Company profile</span><h3>${esc(industry?.name||'Employer')}</h3><p class="sub">${esc(industry?.sector||'')} · ${esc(industry?.region||'')}</p></div><button class="btn sm ghost" data-action="close-modal">Close</button></div>
    <div class="divider"></div><p>${esc(meta.about||'Company information available from the opportunity feed.')}</p>
    <div class="grid g2" style="margin-top:14px"><div class="card pad-sm"><b>Company size</b><p class="sub">${esc(meta.size||'Not provided')}</p></div><div class="card pad-sm"><b>Work mode</b><p class="sub">${esc(meta.workMode||'Not provided')}</p></div></div>
    <div class="sectionMini">Opportunity details</div><div class="opMeta"><span>📍 ${esc(op.location||job?.region||'—')}</span><span>💼 ${esc(op.workMode||job?.type||'—')}</span><span>💰 ${esc(op.compensation||'—')}</span><span>⏳ ${esc(op.duration||'—')}</span><span>📅 ${esc(op.deadline||'—')}</span></div>
    <div class="sectionMini">Skills commonly used</div><div class="chipwrap">${(job?.required||[]).map(r=>`<span class="chip neutral">${esc(r.skill)} · ${r.min}+</span>`).join('')||'<span class="chip neutral">See employer listing</span>'}</div>
  </div></div>`;
}
