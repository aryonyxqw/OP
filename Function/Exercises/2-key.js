'use strict';

const generateKey = (length, characters) => {
  let key = '';
  for (let i = 0; i < length; i++) {
    const l = characters.length;
    const rand = Math.floor(Math.random() * l);
    key += characters[rand];
  }
  return key;
};

const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
const key = generateKey(16, characters);
console.log(key);

module.exports = { generateKey };
