'use strict';

const sum = (...args) => args.reduce((res, number) => res + number, 0);
console.log(sum(1, 2, 3));
module.exports = { sum };
