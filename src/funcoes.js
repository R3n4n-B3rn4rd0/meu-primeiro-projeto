// src/funcoes.js
// Funções básicas para aprendizado

// Função 1: Verificar se número é par
const ehPar = (numero) => {
    return numero % 2 === 0;
};

// Função 2: Calcular fatorial
const fatorial = (n) => {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
};

// Função 3: Verificar se é primo
const ehPrimo = (numero) => {
    if (numero <= 1) return false;
    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) return false;
    }
    return true;
};

// Exportar funções
module.exports = {
    ehPar,
    fatorial,
    ehPrimo
};