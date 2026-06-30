// solver.js - polynomial solving orchestration
import {readPolyFromDOM} from './parser.js';
import {durandKerner, newtonRefine} from './roots.js';
import {copyToClipboard} from '../core/helpers.js';

export function solvePolynomialUI(form, results){
  const coeffs = readPolyFromDOM(form);
  if(!coeffs) { results.textContent='No polynomial found'; return }
  const degree = coeffs.length-1;
  let output='';
  output += `Degree: ${degree}\n`;
  // exact for degree 1 and 2
  if(degree===1){
    const a=coeffs[0], b=coeffs[1];
    const root = -b/a;
    output += `Linear root: ${root}\n`;
    results.textContent=output; window.eqHistory?.add({type:'poly',coeffs,roots:[root],output,t:Date.now()}); return;
  }
  if(degree===2){
    const [a,b,c]=coeffs; const D=b*b-4*a*c;
    if(D>=0){ const r1 = (-b+Math.sqrt(D))/(2*a); const r2 = (-b-Math.sqrt(D))/(2*a); output+=`Roots: ${r1}, ${r2}\n` } else { const r1 = `${(-b)/(2*a)} + ${Math.sqrt(-D)/(2*a)}i`; const r2=`${(-b)/(2*a)} - ${Math.sqrt(-D)/(2*a)}i`; output+=`Roots: ${r1}, ${r2}\n` }
    results.textContent=output; window.eqHistory?.add({type:'poly',coeffs,roots:[],output,t:Date.now()}); return;
  }
  // choose algorithm
  const algo = document.getElementById('polyAlgo').value;
  let roots=[];
  if(algo==='durand' || algo==='auto'){
    roots = durandKerner(coeffs, {maxIter:1000, tol:Number(document.getElementById('polyPrecision').value)||1e-12});
  } else if(algo==='newton'){
    // generate initial via random and refine
    roots = durandKerner(coeffs,{maxIter:200}); roots = newtonRefine(coeffs, roots, {maxIter:500});
  } else {
    roots = durandKerner(coeffs,{maxIter:1000});
  }
  output += `Roots (${roots.length}):\n`;
  roots.forEach((r,i)=>{ output += `r${i+1}: ${formatComplex(r)}\n` });
  results.textContent=output;
  window.eqHistory?.add({type:'poly',coeffs,roots,output,t:Date.now()});
}

function formatComplex(c){
  if(typeof c==='number') return c.toString();
  if(c.im===0) return c.re.toFixed(12);
  return `${c.re.toFixed(8)} ${c.im>=0?'+':'-'} ${Math.abs(c.im).toFixed(8)}i`;
}
