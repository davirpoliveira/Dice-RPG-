// Conecta tudo: liga os botões da tela às funções do projeto.

import { modificador, ladosCustom } from "./elements.js";
import { pool, addToPool, clearPool } from "./pool.js";
import { rollPool } from "./roll.js";
import { renderPool, rollCard, renderHistorico } from "./tela.js";
import { history, addToHistory, clearHistory } from "./history.js";

// Clicar num dado ADICIONA ao pool, não rola
[4, 6, 8, 10, 12, 20].forEach((lados) => {
    document.getElementById(`D${lados}`).addEventListener("click", () => {
        addToPool(lados);   // 1. muda o estado
        renderPool(pool);   // 2. redesenha a tela
    });
});

// Rolar: rola o pool com o modificador, mostra o resultado e salva no histórico
document.getElementById("rolar").addEventListener("click", () => {
    if (pool.length === 0) return;

    const mod = parseInt(modificador.value) || 0;
    const resultado = rollPool(pool, mod);
    rollCard(resultado);

    addToHistory(resultado.texto);   // o histórico guarda só o texto
    renderHistorico(history);
});

// Limpar: esvazia o pool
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

// Tema claro/escuro
const temaBtn = document.getElementById("temaBtn");
const html = document.documentElement;

function aplicarTema(tema) {
    html.setAttribute("data-bs-theme", tema);
    localStorage.setItem("tema", tema);
    temaBtn.textContent = tema === "dark" ? "Theme: Dark" : "Theme: Light";
}

// O script do <head> já aplica o tema antes da página aparecer (evita piscar).
// Aqui só atualiza o texto do botão e garante que tudo está sincronizado.
aplicarTema(localStorage.getItem("tema") || "light");

temaBtn.addEventListener("click", () => {
    const atual = html.getAttribute("data-bs-theme");
    aplicarTema(atual === "dark" ? "light" : "dark");
});

// Tira o foco do botão antes de o modal fechar (evita aviso de aria-hidden)
document.getElementById("rollModal").addEventListener("hide.bs.modal", () => {
    document.activeElement?.blur();
});

