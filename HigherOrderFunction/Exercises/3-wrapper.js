'use strict';

const contract = (fn, ...types) => (...args) => {
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const argType = types[i];
    const typeName = argType.name.toLowerCase();
    if (typeof arg !== typeName) {
      throw new TypeError(`Argument type must be ${typeName}`);
    }
  }
  const res = fn(...args);
  const argType = types[types.length - 1];
  const typeName = argType.name.toLowerCase();
  if (typeof res !== typeName) {
    throw new TypeError(`Result type must be ${typeName}`);
  }
  return res;
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.log(addNumbers(2, 3));

module.exports = { contract };