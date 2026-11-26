'use strict';

const max = (matrix) => {
  let maxNum = matrix[0][0];
  for (let i = 0; i < matrix.length; i++) {
    const row = matrix[i];
    for (let j = 0; j < row.length; j++) {
      const num = row[j];
      if (num > maxNum) {
        maxNum = num;
      }
    }
  }
  return maxNum;
};

const m = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]];
console.log(max(m));

module.exports = { max };
