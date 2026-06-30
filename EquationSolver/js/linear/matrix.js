// linear/matrix.js - matrix utilities using math.js

export function readMatrixFromDOM(container){
  const coeffs = Array.from(container.querySelectorAll('input.coeff'));
  if(coeffs.length===0) return null;
  const maxR = Math.max(...coeffs.map(i=>Number(i.dataset.r)));
  const maxC = Math.max(...coeffs.map(i=>Number(i.dataset.c)));
  const n = maxR+1;
  const A = Array.from({length:n}, ()=>Array.from({length:n}, ()=>0));
  coeffs.forEach(i=>{A[Number(i.dataset.r)][Number(i.dataset.c)]=Number(i.value)||0});
  const rhsEls = Array.from(container.querySelectorAll('input.rhs'));
  const b = Array.from({length:n}, ()=>0);
  rhsEls.forEach(i=>b[Number(i.dataset.r)]=Number(i.value)||0);
  return {A,b};
}

export function det(A){
  try{return math.det(A);}catch(e){return null}
}

export function matToString(M){
  return JSON.stringify(M);
}
