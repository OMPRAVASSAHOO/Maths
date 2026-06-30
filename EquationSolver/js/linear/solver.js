// solver.js - orchestration for linear solving
import {readMatrixFromDOM} from './matrix.js';
import {gaussianElimination, backSubstitute} from './gaussian.js';
import {copyToClipboard, download} from '../core/helpers.js';

export function solveSystemUI(form, results){
  const data = readMatrixFromDOM(form);
  if(!data){results.textContent='No matrix found'; return}
  const {A,b} = data;
  // compute determinant if square
  let det=null; try{ det = math.det(A); }catch(e){det=null}
  // do elimination
  const res = gaussianElimination(A,b);
  const back = backSubstitute(res.A,res.b);
  // compute rank
  const rank = computeRank(res.A);

  // prepare output
  let out = '';
  out += `Determinant: ${det!==null?det:''}\nRank: ${rank}\n\n`;
  res.steps.forEach((s,idx)=>{ out += `Step ${idx+1}: ${s.desc}\n` + matrixToText(s.A,s.b) + '\n\n';});
  out += `Final (RREF):\n` + matrixToText(res.A,res.b) + '\n\n';
  if(back.type==='unique'){
    out += 'Solution (unique):\n'; back.x.forEach((v,i)=> out += `x${i+1} = ${Number(v).toPrecision(12)}\n`);
  } else if(back.type==='inconsistent'){
    out += 'No solution (inconsistent system)\n';
  } else {
    out += 'Infinite solutions (free parameters)\n';
  }
  results.textContent = out;
  // store to history
  try{ window.eqHistory?.add({type:'linear',A,b,det,rank,output:out,t:Date.now()}); }catch(e){}
}

function matrixToText(A,b){
  return A.map((row,i)=> row.map(v=>Number(v).toFixed(4)).join('\t') + '\t|\t' + Number(b[i]).toFixed(4)).join('\n');
}

function computeRank(A){
  // simple rank via RREF
  const m = JSON.parse(JSON.stringify(A));
  const rows = m.length; const cols = m[0].length;
  let r=0;
  for(let c=0;c<cols && r<rows;c++){
    let sel=r; while(sel<rows && Math.abs(m[sel][c])<1e-12) sel++;
    if(sel===rows) continue;
    [m[sel],m[r]]=[m[r],m[sel]];
    const piv = m[r][c];
    for(let j=c;j<cols;j++) m[r][j]/=piv;
    for(let i=0;i<rows;i++) if(i!==r){ const f=m[i][c]; for(let j=c;j<cols;j++) m[i][j]-=f*m[r][j];}
    r++;
  }
  return r;
}
