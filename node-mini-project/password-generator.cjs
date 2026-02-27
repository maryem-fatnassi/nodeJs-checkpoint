// password-generator.js
const generator = require("generate-password");

const password = generator.generate({
  length: 10,
  numbers: true,
  symbols: true,
  uppercase: true
});

console.log("Mot de passe généré :", password);