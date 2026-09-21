'use strict';

const iface = {
  m1: (x) => [x],
  m2(x, y) {
    return [x, y];
  },
  m3(x, y, z) {
    return [x, y, z];
  },
};

const methods = (iface) => {
  const res = [];
  for (const key in iface) {
    const el = iface[key];
    if (typeof el === 'function') {
      res.push([key, el.length]);
    }
  }
  return res;
};

console.log(JSON.stringify(methods(iface)));
module.exports = { methods };
