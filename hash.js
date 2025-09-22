const bcrypt = require('bcrypt.hashSync');
console.log(bcrypt.hashSync('password', 10));