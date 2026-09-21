'use strict';

const createUser = (name, city) => {
  const User = { name, city };
  return User;
};

const newUser = createUser('Marcus Aurelius', 'Roma');
console.log(newUser);

module.exports = { createUser };
