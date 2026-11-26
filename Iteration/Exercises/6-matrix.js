'use strict';

const max = (matrix) => {
  let max_num = matrix[0][0];
  for (let i = 0; i < matrix.length; i++) {
    const row = matrix[i];
    for (let j = 0; j < row.length; j++) {
      const num = row[j];
      if (num > max_num) {
        max_num = num;
      }
    }
  }
  return max_num;
};

let m = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]];
console.log(max(m));

module.exports = { max };
