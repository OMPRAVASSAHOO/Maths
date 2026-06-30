// parser.js - read polynomial coefficients from DOM
export function readPolyFromDOM(container){
  const coeffs = Array.from(container.querySelectorAll('input.poly-coeff'));
  if(!coeffs.length) return null;
  // inputs are ordered degree -> 0
  const arr = coeffs.map(i=>Number(i.value)||0);
  return arr;
}
