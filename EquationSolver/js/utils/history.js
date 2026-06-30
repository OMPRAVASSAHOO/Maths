// history.js - manage saved problems
import * as Storage from './storage.js';

class HistoryClass{
  constructor(){ this.items = Storage.loadAll()||[]; window.eqHistory=this; }
  add(item){ this.items.unshift(item); Storage.saveAll(this.items); }
  list(){ return this.items; }
  remove(index){ this.items.splice(index,1); Storage.saveAll(this.items); }
  clear(){ this.items = []; Storage.saveAll(this.items); }
  renderList(){
    const el = document.getElementById('historyList'); el.innerHTML='';
    if(this.items.length===0){ el.textContent='No history yet'; return }
    this.items.forEach((it,idx)=>{
      const div = document.createElement('div'); div.className='step';
      div.innerHTML = `<div style="display:flex;justify-content:space-between"><div><strong>${it.type}</strong> • ${new Date(it.t).toLocaleString()}</div><div><button data-i="${idx}" class="open">Open</button><button data-i="${idx}" class="del">Delete</button></div></div><pre>${it.output?.slice(0,800)||''}</pre>`;
      el.appendChild(div);
    });
    el.querySelectorAll('button.open').forEach(b=>b.addEventListener('click', e=>{ const i=Number(b.dataset.i); alert('Reopening not implemented in demo — would populate inputs from history.'); }));
    el.querySelectorAll('button.del').forEach(b=>b.addEventListener('click', e=>{ const i=Number(b.dataset.i); this.remove(i); this.renderList(); }));
  }
}
export const History = new HistoryClass();
