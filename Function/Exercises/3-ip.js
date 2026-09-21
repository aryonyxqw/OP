'use strict';

const ipToInt = (ip = '127.0.0.1') => {
  const arr = ip.split('.').map(Number);
  const ipInt = arr[0] << 24 | arr[1] << 16 | arr[2] << 8 | arr[3];
  return ipInt;
};

console.log(ipToInt('192.168.1.10'));
module.exports = { ipToInt };
