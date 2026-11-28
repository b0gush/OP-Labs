'use strict';
 
const contract = (fn, ...types) => {
  const resultType = types[types.length - 1];
  const argTypes = types.slice(0, -1);
 
  const check = (value, type, name) => {
    const actual = value === undefined || value === null ? null : value.constructor;
    if (!actual || actual.name !== type.name) {
      throw new TypeError(`${name} expected to be ${type.name}`);
    }
  };
 
  return (...args) => {
    argTypes.forEach((type, i) => check(args[i], type, `Argument ${i + 1}`));
    const result = fn(...args);
    check(result, resultType, 'Result');
    return result;
  };
};
 
module.exports = { contract };
 