'use strict';

const phonebook = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Julia Caesar', phone: '+380501234567' },
  { name: 'Alexander Hamilton', phone: '+380671112233' },
  { name: 'Sofia Loren', phone: '+380931234567' },
  { name: 'Leonardo Da Vinci', phone: '+380991234567' },
];

const findPhoneByName = (name) => {
  for (const user of phonebook)
    if (user.name === name) return user.phone;
};

console.log(findPhoneByName('Julia Caesar'));
module.exports = { phonebook, findPhoneByName };
