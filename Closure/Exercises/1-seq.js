'use strict';

const seq = (f) => (g) => {
  if (typeof g === 'number') {
    return f(g);
  }
  return seq((x) => f(g(x)));
};

console.log(seq((x) => x + 7)((x) => x * 2)(5));
module.exports = { seq };
