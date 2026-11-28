'use strict';
 
const compose = (...fns) => {
  const handlers = { error: [] };
  const composed = (x) => {
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        x = fns[i](x);
      }
      return x;
    } catch (error) {
      for (const handler of handlers.error) handler(error);
      return undefined;
    }
  };
  composed.on = (name, handler) => {
    const list = handlers[name];
    if (list) list.push(handler);
  };
  return composed;
};
 
module.exports = { compose };
 