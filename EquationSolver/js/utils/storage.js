// storage.js - simple localStorage wrapper
const KEY = 'eqsolver_history_v1';
export function saveAll(data){ localStorage.setItem(KEY, JSON.stringify(data)); }
export function loadAll(){ try{ return JSON.parse(localStorage.getItem(KEY)||'[]'); }catch(e){return []} }
