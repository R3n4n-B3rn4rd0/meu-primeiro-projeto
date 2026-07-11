// src/main.js
const { ehPar, fatorial, ehPrimo } = require('./funcoes');

console.log('=== TESTANDO FUNÇÕES ===\n');

console.log(`10 é par? ${ehPar(10)}`);
console.log(`7 é par? ${ehPar(7)}`);
console.log(`Fatorial de 5: ${fatorial(5)}`);
console.log(`13 é primo? ${ehPrimo(13)}`);
console.log(`15 é primo? ${ehPrimo(15)}`);