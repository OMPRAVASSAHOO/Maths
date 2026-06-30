// gaussian.js - perform elimination with step records

export function cloneMat(M){return M.map(row=>row.slice())}

export function gaussianElimination(Ain, bin){
  const A = cloneMat(Ain.map(r=>r.map(v=>Number(v))));
  const b = bin.slice().map(v=>Number(v));
  const n = A.length;
  const steps = [];
  const pushStep = (desc)=>{steps.push({desc, A:cloneMat(A), b:b.slice()})}
  pushStep('Start');
  // forward elimination
  let row=0;
  for(let col=0; col<n && row<n; col++){
    // pivot
    let sel = row;
    for(let i=row;i<n;i++) if(Math.abs(A[i][col])>Math.abs(A[sel][col])) sel=i;
    if(Math.abs(A[sel][col])<1e-12){ continue; }
    if(sel!==row){ [A[sel],A[row]]=[A[row],A[sel]]; [b[sel],b[row]]=[b[row],b[sel]]; pushStep(`Swap row ${sel+1} with row ${row+1}`);}    
    // normalize
    const piv = A[row][col];
    for(let j=col;j<n;j++) A[row][j] /= piv;
    b[row] /= piv; pushStep(`Normalize row ${row+1}`);
    // eliminate
    for(let i=0;i<n;i++){
      if(i===row) continue;
      const factor = A[i][col];
      for(let j=col;j<n;j++) A[i][j] -= factor*A[row][j];
      b[i] -= factor*b[row];
      if(Math.abs(factor)>1e-12) pushStep(`Eliminate row ${i+1} using row ${row+1} (factor ${factor.toFixed(4)})`);
    }
    row++;
  }
  pushStep('Reached RREF (approx)');
  return {A,b,steps};
}

export function backSubstitute(A,b){
  const n=A.length; const x=Array(n).fill(0);
  for(let i=n-1;i>=0;i--){
    let s=b[i];
    let pivCol=-1; for(let j=0;j<n;j++) if(Math.abs(A[i][j])>1e-9){pivCol=j;break}
    if(pivCol===-1){ if(Math.abs(s)>1e-9) return {type:'inconsistent'}; else continue; }
    for(let j=pivCol+1;j<n;j++) s -= A[i][j]*x[j];
    x[pivCol]=s/A[i][pivCol];
  }
  return {type:'unique', x};
}
