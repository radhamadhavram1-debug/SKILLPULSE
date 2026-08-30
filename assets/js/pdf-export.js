export async function exportSkillPassportPDF(student){
  const jsPDF = (await import('https://esm.sh/jspdf@2.5.1')).jsPDF;
  const doc=new jsPDF(); doc.setFontSize(20);doc.text('SkillPulse — Skill Passport',20,25);
  doc.setFontSize(12);doc.text(`Student: ${student?.name||'Student'}`,20,40);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`,20,50);
  let y=65; for(const [k,v] of Object.entries(student?.skills||{})){doc.text(`${k}: ${v}%`,20,y);y+=8;if(y>280){doc.addPage();y=20}}
  doc.save('SkillPassport.pdf');
}
