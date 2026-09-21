'use strict';

const fn = () => {
  const cnst = { name: 'Oryna' };
  let lt = { name: 'Veronika' };
  console.log(cnst.name, lt.name);

  cnst.name = 'Gabriella';
  lt.name = 'Roman';
  console.log(cnst.name, lt.name);

  const n = { name: 'Johnny' };
  // cnst = n; ERROR
  lt = n;
  console.log(cnst.name, lt.name);
};

fn();
module.exports = { fn };
