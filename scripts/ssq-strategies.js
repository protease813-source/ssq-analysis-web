"use strict";

(function(root) {
  const engine = typeof module !== "undefined"
    ? require("./ssq-engine.js")
    : root.SSQEngine;

  const modes = [
    "random","hot","cold",
    "omission","balanced","combined"
  ];

  function weight(s, mode) {
    switch(mode) {
      case "hot": return 1 + 5*s.frequency;
      case "cold": return 1 + 5*(1-s.frequency);
      case "omission": return 1 + Math.log1p(s.omission);
      case "combined":
        return 1 + 2*s.frequency
          + Math.log1p(s.omission);
      default: return 1;
    }
  }

  function pick(rows, count, mode) {
    const pool = rows.slice();
    const result = [];
    while(result.length < count) {
      const weights = pool.map(s=>weight(s,mode));
      let r = Math.random()*weights.reduce((a,b)=>a+b,0);
      let i = 0;
      while(i < pool.length-1 && r >= weights[i]) {
        r -= weights[i++];
      }
      result.push(pool.splice(i,1)[0].number);
    }
    return result.sort((a,b)=>a-b);
  }

  function balanced(red) {
    const odd = red.filter(n=>n%2).length;
    const sum = red.reduce((a,b)=>a+b,0);
    const zones = [
      red.filter(n=>n<=11).length,
      red.filter(n=>n>=12 && n<=22).length,
      red.filter(n=>n>=23).length
    ];
    return odd>=2 && odd<=4
      && sum>=75 && sum<=129
      && zones.every(n=>n>=1 && n<=4);
  }

  function generate(history, mode="random", range=30) {
    if(!modes.includes(mode))
      throw new Error("Invalid mode");
    const stats = engine.analyze(history,range);
    for(let i=0;i<1000;i++) {
      const red = pick(stats.red,6,mode);
      if(mode==="balanced" && !balanced(red)) continue;
      const blue = pick(stats.blue,1,mode)[0];
      return {red,blue,mode};
    }
    throw new Error("No matching combination");
  }

  const api = {generate,modes,balanced};
  if(typeof module !== "undefined")
    module.exports = api;
  else root.SSQStrategies = api;
})(typeof window !== "undefined" ? window : globalThis);
