// app.js - entry point
import {initTheme, toggleTheme} from './ui/theme.js';
import {initMenu} from './ui/menu.js';
import {setupLinear} from './linear/generator.js';
import {setupPolynomial} from './polynomial/generator.js';
import {History} from './utils/history.js';

// Initialize theme and UI
initTheme();
initMenu();

// Wire up home buttons
document.querySelectorAll('.card button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const tgt = btn.dataset.target;
    document.getElementById('home').classList.add('hidden');
    document.getElementById(tgt).classList.remove('hidden');
  })
})

// Settings
document.getElementById('btnSettings').addEventListener('click', ()=>document.getElementById('modalSettings').classList.remove('hidden'));
['settingsClose'].forEach(id=>document.getElementById(id).addEventListener('click', ()=>document.getElementById('modalSettings').classList.add('hidden')));

// History modal
const historyModal = document.getElementById('modalHistory');
document.getElementById('btnHistory').addEventListener('click', ()=>{History.renderList(); historyModal.classList.remove('hidden')});
['historyClose'].forEach(id=>document.getElementById(id).addEventListener('click', ()=>historyModal.classList.add('hidden')));
document.getElementById('historyClear').addEventListener('click', ()=>{History.clear(); History.renderList();});

// About
document.getElementById('btnAbout').addEventListener('click', ()=>document.getElementById('modalAbout').classList.remove('hidden'));
['aboutClose'].forEach(id=>document.getElementById(id).addEventListener('click', ()=>document.getElementById('modalAbout').classList.add('hidden')));

// Theme toggle
document.getElementById('btnTheme').addEventListener('click', ()=>{toggleTheme();});

// Initialize solvers
setupLinear();
setupPolynomial();

// Keyboard shortcuts
window.addEventListener('keydown', (e)=>{
  if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){
    document.getElementById('modalSettings').classList.toggle('hidden');
  }
})

// Save app state on unload
window.addEventListener('beforeunload', ()=>{/* placeholder - modules persist history */});
