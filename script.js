// Tipos de operadores aritméticos
// + (adição) | - (subtração) | * (multiplicação)

// Valores base
const precoBase = 200;
const desconto = 0.10; // 10%
const frete = 23;

// Cálculos
const valorDesconto = precoBase * desconto;
const precoComDesconto = precoBase - valorDesconto;
const precoFinal = precoComDesconto + frete;

// Exibir no HTML
document.getElementById("preco-final").innerText = precoComDesconto.toFixed(2);
document.getElementById("preco-frete").innerText = precoFinal;

