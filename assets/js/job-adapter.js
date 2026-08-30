const DEMO_JOBS=[
 {id:'demo-1',title:'Ayurveda Clinical Intern',company:'AYUSH Demo Hospital',skills:['diagnostics','comms'],mode:'DEMO'},
 {id:'demo-2',title:'Herbal Formulation Trainee',company:'Herbal Labs Demo',skills:['formulation','qc'],mode:'DEMO'}
];
export async function fetchJobs({url='',demo=true}={}){
  try{
    if(!url) throw new Error('No live job API configured');
    const res=await fetch(url,{headers:{Accept:'application/json'}});
    if(!res.ok) throw new Error(`Job API ${res.status}`);
    return {mode:'LIVE',jobs:await res.json()};
  }catch(error){
    if(!demo) throw error;
    return {mode:'DEMO',jobs:DEMO_JOBS,error:String(error.message)};
  }
}
