// steps.js - render steps (kept minimal here)
export function renderSteps(container, steps){
  container.innerHTML = '';
  steps.forEach((s,idx)=>{
    const div=document.createElement('div'); div.className='step';
    div.innerHTML = `<strong>Step ${idx+1}:</strong> ${s.desc}<pre>${s.A.map((r,i)=>r.map(v=>v.toFixed(4)).join('\t')+' | '+s.b[i].toFixed(4)).join('\n')}</pre>`;
    container.appendChild(div);
  })
}
