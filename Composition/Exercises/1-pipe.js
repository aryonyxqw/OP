'use strict';

const pipe = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('All arguments must be functions');
    }
  }
  return (x) => fns.reduce((result, fn) => fn(result), x);
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;
const piped = pipe(inc, twice, cube);
console.log(piped(2));
module.exports = { pipe };
