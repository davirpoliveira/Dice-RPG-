import { modificador, ladosCustom } from "./elements.js";
import { pool, addToPool, clearPool } from "./pool.js";
import { rollPool } from "./roll.js";   // confere o nome real do arquivo
import { renderPool, rollCard, renderHistorico } from "./tela.js";
import { history, addToHistory, clearHistory } from "./history.js";

// Clicar num dado ADICIONA ao grupo, não rola
[4, 6, 8, 10, 12, 20].forEach((lados) => {
    document.getElementById(`D${lados}`).addEventListener("click", () => {
        addToPool(lados);   // 1. muda o estado
        renderPool(pool);   // 2. redesenha a tela
    });
});

// Botão Rolar
document.getElementById("rolar").addEventListener("click", () => {
    if (pool.length === 0) return;

    const mod = parseInt(modificador.value) || 0;
    const texto = rollPool(pool, mod);   // calcula
    rollCard(texto);                     // mostra o card

    addToHistory(texto);                 // guarda no estado
    renderHistorico(history);            // redesenha a lista
});

// Botão Limpar
document.getElementById("limparPool").addEventListener("click", () => {
    clearPool();
    renderPool(pool);
});

// Dado customizado
document.getElementById("addCustom").addEventListener("click", () => {
    const lados = parseInt(ladosCustom.value);

    // Valida: precisa ser um número entre 2 e 1000
    if (!lados || lados < 2 || lados > 1000) return;

    addToPool(lados);
    renderPool(pool);
});

// Limpar histórico
document.getElementById("limparHistorico").addEventListener("click", () => {
    clearHistory();
    renderHistorico(history);
});