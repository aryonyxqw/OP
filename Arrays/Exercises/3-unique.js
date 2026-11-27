'use strict';

const unique = (array) => {
  const res = [];
  for (const el of array) {
    if (!res.includes(el)) {
      res.push(el);
    }
  }
  return res;
};

const array = [1, 2, 3, 2, 3, 4, 4, 4, 5];
console.log(unique(array));

module.exports = { unique };
