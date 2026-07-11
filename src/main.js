// src/main.js
// Arquivo principal do projeto

console.log('=== MEU PRIMEIRO PROJETO ===');
console.log('Bem-vindo ao meu repositório de aprendizado!');
console.log('Autor: R3n4n-B3rn4rd0');
console.log('Data: 11/07/2026');
console.log('');

// Funções básicas
const saudacao = (nome) => {
    return `Olá, ${nome}! Bem-vindo ao meu projeto.`;
};

const soma = (a, b) => a + b;

const multiplicacao = (a, b) => a * b;

// Testes
console.log(saudacao('R3n4n'));
console.log(`2 + 3 = ${soma(2, 3)}`);
console.log(`4 * 5 = ${multiplicacao(4, 5)}`);