'use strict';

const phonebook = {
  'Marcus Aurelius': '+380445554433',
  'Julia Caesar': '+380501234567',
  'Alexander Hamilton': '+380671112233',
  'Sofia Loren': '+380931234567',
  'Leonardo Da Vinci': '+380991234567'
};

const findPhoneByName = (name) => phonebook[name];

console.log(findPhoneByName('Julia Caesar'));
module.exports = { phonebook, findPhoneByName };
