// Pega os elementos do HTML pelo id e exporta pros outros arquivos.
// Funciona porque o script é type="module", que só roda depois do HTML carregar.

// Pool e campos de entrada
const quantidade = document.getElementById("quantidade");
const modificador = document.getElementById("modificador");
const ladosCustom = document.getElementById("ladosCustom");
const poolTexto = document.getElementById("poolTexto");

// Modal de resultado
const rollModal = document.getElementById("rollModal");
const rollFormula = document.getElementById("rollFormula");
const rollDetail = document.getElementById("rollDetail");
const rollTotal = document.getElementById("rollTotal");

// Histórico (menu lateral)
const historicoLista = document.getElementById("historicoLista");

export {
    quantidade, modificador, ladosCustom, poolTexto,
    rollModal, rollFormula, rollDetail, rollTotal,
    historicoLista,
};