// generator.js for UI helpers used by solvers
import {VAR_NAMES, MAX_AUTOGEN} from '../core/constants.js';
import {formatSup} from '../core/helpers.js';

export function genVarNames(n){
  const arr = [];
  let pool = [...VAR_NAMES];
  for(let i=0;i<n;i++){
    if(i<pool.length) arr.push(pool[i]);
    else arr.push('v'+(i+1));
  }
  return arr;
}

export function buildMatrixInputs(container, vars){
  // container: element, vars: number
  const names = genVarNames(vars);
  container.innerHTML = '';
  const grid = document.createElement('div');
  grid.className='matrix-grid';
  grid.style.gridTemplateColumns = `repeat(${vars+2}, auto)`; // coefficients + constant + label
  // header row
  for(let j=0;j<vars;j++){
    const h = document.createElement('div'); h.className='small'; h.textContent=names[j]; grid.appendChild(h);
  }
  grid.appendChild(document.createElement('div'));
  grid.appendChild(document.createElement('div'));
  for(let i=0;i<vars;i++){
    for(let j=0;j<vars;j++){
      const inp = document.createElement('input'); inp.type='number'; inp.step='any'; inp.value = (Math.random()*6-3).toFixed(0);
      inp.dataset.r=i; inp.dataset.c=j; inp.className='coeff'; grid.appendChild(inp);
    }
    const plus = document.createElement('div'); plus.textContent = '='; plus.className='small'; grid.appendChild(plus);
    const rhs = document.createElement('input'); rhs.type='number'; rhs.step='any'; rhs.value=(Math.random()*10-5).toFixed(0); rhs.className='rhs'; rhs.dataset.r=i; grid.appendChild(rhs);
  }
  container.appendChild(grid);
}

export function buildPolyInputs(container, degree){
  container.innerHTML='';
  const wrap=document.createElement('div'); wrap.className='poly-grid';
  for(let d=degree; d>=0; d--){
    const row=document.createElement('div'); row.className='kv';
    const inp=document.createElement('input'); inp.type='number'; inp.step='any'; inp.value=(d%2?0:1);
    inp.dataset.power=d; inp.className='poly-coeff';
    const label=document.createElement('div'); label.className='small';
    label.innerHTML = `x${formatSup(d)}`;
    row.appendChild(inp); row.appendChild(label); wrap.appendChild(row);
  }
  container.appendChild(wrap);
}
