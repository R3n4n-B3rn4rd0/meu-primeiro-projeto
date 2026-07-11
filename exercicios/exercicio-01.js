// exercicios/exercicio-01.js
// Exercício 1: Manipulação de Arrays

console.log('=== EXERCÍCIO 1: ARRAYS ===\n');

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Usar map para dobrar números
const dobrados = numeros.map(n => n * 2);
console.log('Números dobrados:', dobrados);

// Usar filter para números pares
const pares = numeros.filter(n => n % 2 === 0);
console.log('Números pares:', pares);

// Usar reduce para somar
const soma = numeros.reduce((acc, n) => acc + n, 0);
console.log('Soma total:', soma);

// Usar find para encontrar primeiro maior que 5
const primeiro = numeros.find(n => n > 5);
console.log('Primeiro número > 5:', primeiro);