// linear/generator.js - UI for linear solver
import {buildMatrixInputs} from '../ui/generator.js';
import {solveSystemUI} from './solver.js';

export function setupLinear(){
  const genBtn = document.getElementById('linearGenerate');
  const solveBtn = document.getElementById('linearSolve');
  const exportBtn = document.getElementById('linearExport');
  const varsInput = document.getElementById('linearVars');
  const form = document.getElementById('linearForm');
  const results = document.getElementById('linearResults');

  genBtn.addEventListener('click', ()=>{
    const n = Math.max(1, Math.floor(Number(varsInput.value)||1));
    buildMatrixInputs(form, n);
    results.innerHTML='';
  });
  solveBtn.addEventListener('click', ()=>{ solveSystemUI(form, results); });
  exportBtn.addEventListener('click', ()=>{ /* placeholder - uses solver export */ window.alert('Use export button on results'); });
  // generate initial
  buildMatrixInputs(form, Number(varsInput.value)||3);
}
