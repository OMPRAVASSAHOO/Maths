// polynomial/generator.js
import {buildPolyInputs} from '../ui/generator.js';
import {solvePolynomialUI} from './solver.js';

export function setupPolynomial(){
  const genBtn=document.getElementById('polyGenerate');
  const solveBtn=document.getElementById('polySolve');
  const exportBtn=document.getElementById('polyExport');
  const degInput=document.getElementById('polyDegree');
  const form=document.getElementById('polyForm');
  const results=document.getElementById('polyResults');

  genBtn.addEventListener('click', ()=>{ const d=Math.max(1,Math.floor(Number(degInput.value)||1)); buildPolyInputs(form,d); results.innerHTML=''; });
  solveBtn.addEventListener('click', ()=>{ solvePolynomialUI(form, results); });
  // initial
  buildPolyInputs(form, Number(degInput.value)||3);
}
