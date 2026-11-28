'use strict';
 
const seq = (...fs) => (x) =>
  typeof x === 'function' ? seq(...fs, x) : fs.reduceRight((a, f) => f(a), x);
 
module.exports = { seq };
 
