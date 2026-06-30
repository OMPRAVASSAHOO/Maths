// helpers.js - small utilities
export function el(q){return document.querySelector(q)}
export function elAll(q){return Array.from(document.querySelectorAll(q))}
export function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
export function formatSup(power){
  const map = {0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};
  return String(power).split('').map(d=>map[d]||d).join('')
}
export function download(filename, text){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
  a.download=filename;document.body.appendChild(a);a.click();a.remove();
}
export function copyToClipboard(text){navigator.clipboard?.writeText(text)}
export function prettyComplex(c){
  if(typeof c === 'string') return c;
  if(c.im===0) return c.re.toString();
  if(c.re===0) return c.im+'i';
  return `${c.re}${c.im>=0?'+':''}${c.im}i`;
}
