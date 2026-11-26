'use strict';

const sum = (...args) => {
  let s = 0;
  let i = 0;
  const l = args.length;
  do {
    if (i < l) {
      s += args[i];
      i++;
    }
  } while (i < l);
  return s;
};
module.exports = { sum };
