'use strict';

const removeElements = (array, ...items) => {
  for (const item of items) {
    const index = array.indexOf(item);
    if (index !== -1) {
      array.splice(index, 1);
    }
  }
};

const array = [1, 2, 3, 4, 5];
removeElements(array, 3, 5);
console.log(array);

module.exports = { removeElements };
