'use strict';

const difference = (array1, array2) => {
  const res = [];
  for (const el of array1) {
    if (!array2.includes(el)) {
      res.push(el);
    }
  }
  return res;
};

const array1 = [1, 2, 3, 4, 5];
const array2 = [1, 2, 6, 7];
console.log(difference(array1, array2));

module.exports = { difference };
