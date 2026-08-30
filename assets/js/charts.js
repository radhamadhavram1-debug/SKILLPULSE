export function renderCharts(canvas,data=[],label='Skill readiness'){
  if(!canvas)return null; const ctx=canvas.getContext('2d');const w=canvas.width=canvas.clientWidth*devicePixelRatio;const h=canvas.height=canvas.clientHeight*devicePixelRatio;ctx.scale(devicePixelRatio,devicePixelRatio);
  const cw=canvas.clientWidth,ch=canvas.clientHeight;ctx.clearRect(0,0,cw,ch);ctx.font='12px Inter, sans-serif';ctx.fillStyle='#17324d';
  const max=Math.max(100,...data.map(x=>Number(x.value)||0)); const bw=Math.max(12,(cw-40)/Math.max(1,data.length)-8);
  data.forEach((x,i)=>{const v=Number(x.value)||0;const bh=(v/max)*(ch-55);const px=25+i*(bw+8);ctx.fillRect(px,ch-30-bh,bw,bh);ctx.fillText(String(x.label||''),px,ch-12);ctx.fillText(String(v),px,ch-38-bh)});
  return {label,count:data.length};
}
