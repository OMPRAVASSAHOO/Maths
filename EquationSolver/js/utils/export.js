// export.js - export utilities
import {download, copyToClipboard} from '../core/helpers.js';

export function exportJSON(obj, name='export.json'){ download(name, JSON.stringify(obj,null,2)); }
export function exportTXT(text, name='export.txt'){ download(name, text); }
export function exportCSV(table, name='export.csv'){ // simple CSV
  const rows = table.map(r=>r.map(c=>`"${String(c).replace(/\"/g,'\"\"')}"`).join(','));
  download(name, rows.join('\n'));
}
export function printText(text){ const w=window.open('about:blank','print'); w.document.write(`<pre>${text}</pre>`); w.document.close(); w.focus(); w.print(); }
