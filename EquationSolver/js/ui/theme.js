// theme.js - toggles and persists theme
const THEME_KEY = 'eqsolver_theme';
export function initTheme(){
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  apply(saved);
}
function apply(mode){
  const link = document.getElementById('darkStylesheet');
  if(mode==='light') link.disabled = true; else link.disabled=false;
  localStorage.setItem(THEME_KEY, mode);
}
export function toggleTheme(){
  const current = localStorage.getItem(THEME_KEY) || 'dark';
  apply(current==='dark'?'light':'dark');
}
