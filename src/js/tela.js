// Responsável por desenhar na tela: o pool de dados, o card de resultado
// e a lista do histórico.

import { rollModal, rollFormula, rollDetail, rollTotal, poolTexto, historicoLista } from "./elements.js";

// Mostra o que está no pool (ex.: "2d4 + 1d20").
// Se estiver vazio, mostra "Nenhum dado selecionado".
export function renderPool(pool) {
    poolTexto.textContent = pool.length
        ? pool.map((item) => `${item.amount}d${item.sides}`).join(" + ")
        : "Nenhum dado selecionado";
}

// "bootstrap" vem do script global (bundle) carregado no index.html
const modal = new bootstrap.Modal(rollModal);

// Tira o foco do botão antes de o modal fechar (evita o aviso de aria-hidden)
rollModal.addEventListener("hide.bs.modal", () => {
    document.activeElement?.blur();
});

// Preenche e abre o card com o resultado da rolagem.
// Recebe o objeto devolvido pelo rollPool().
export function rollCard({ formula, detalhe, total, destaque }) {
    rollFormula.textContent = formula;
    rollDetail.textContent = detalhe;
    rollDetail.hidden = !detalhe;
    rollTotal.textContent = total;

    // Limpa o efeito da rolagem anterior e aplica o novo
    const conteudo = rollModal.querySelector(".modal-content");
    rollTotal.classList.remove("total-min", "total-max");
    conteudo.classList.remove("tremer");

    if (destaque === "min") {
        rollTotal.classList.add("total-min");
        conteudo.classList.add("tremer");
    }
    if (destaque === "max") {
        rollTotal.classList.add("total-max");
    }

    modal.show();
}

// Desenha a lista do histórico. Recebe uma lista de textos.
export function renderHistorico(historico) {
    const itens = historico.map((texto) => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = texto;
        return li;
    });

    historicoLista.replaceChildren(...itens);
}