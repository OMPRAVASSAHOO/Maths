// roots.js - root-finding implementations: Durand-Kerner, Newton-Raphson

function polyEval(coeffs, x){ // coeffs: [a_n ... a0]
  let y = math.complex(0,0);
  for(let i=0;i<coeffs.length;i++){
    y = math.add(math.multiply(y, x), coeffs[i]);
  }
  return y;
}

export function durandKerner(coeffs, opts={maxIter:200, tol:1e-12}){
  const n = coeffs.length-1;
  if(n<=0) return [];
  // normalized coefficients highest-first
  const a0 = coeffs[0];
  const c = coeffs.map(v=>math.complex(v/a0 || v));
  let roots = [];
  // initial guesses on unit circle
  for(let k=0;k<n;k++) roots.push(math.complex(0.4+0.9*Math.cos(2*Math.PI*k/n), 0.9*Math.sin(2*Math.PI*k/n)));
  for(let iter=0;iter<opts.maxIter;iter++){
    let changed = 0;
    for(let i=0;i<n;i++){
      const xi = roots[i];
      let denom = math.complex(1,0);
      for(let j=0;j<n;j++) if(i!==j) denom = math.multiply(denom, math.subtract(xi, roots[j]));
      const num = polyEval(c, xi);
      const delta = math.divide(num, denom);
      roots[i] = math.subtract(xi, delta);
      if(math.abs(delta) > opts.tol) changed++;
    }
    if(changed===0) break;
  }
  return roots;
}

export function newtonRefine(coeffs, init, opts={maxIter:200,tol:1e-12}){
  const res = init.slice();
  const n = coeffs.length-1;
  const deriv = derivative(coeffs);
  for(let i=0;i<res.length;i++){
    for(let k=0;k<opts.maxIter;k++){
      const f = polyEval(coeffs, res[i]);
      const f1 = polyEval(deriv, res[i]);
      if(math.abs(f1)===0) break;
      const delta = math.divide(f, f1);
      res[i] = math.subtract(res[i], delta);
      if(math.abs(delta) < opts.tol) break;
    }
  }
  return res;
}

function derivative(coeffs){
  const n = coeffs.length-1; const out=[];
  for(let i=0;i<n;i++) out.push( coeffs[i] * (n-i) );
  return out;
}
