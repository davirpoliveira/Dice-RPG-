import { rollModal, rollFormula, rollDetail, rollTotal, poolTexto, historicoLista } from "./elements.js";

export function renderPool(pool) {
    poolTexto.textContent = pool.length
        ? pool.map((item) => `${item.amount}d${item.sides}`).join(" + ")
        : "Nenhum dado selecionado";
}

// Cria o card com o resultado
const modal = new bootstrap.Modal(rollModal);

export function rollCard({ formula, detalhe, total }) {
    rollFormula.textContent = formula;
    rollDetail.textContent = detalhe;
    rollDetail.hidden = !detalhe;   // esconde se for 1 dado sem modificador
    rollTotal.textContent = total;

    modal.show();
}
// Desenha a lista do histórico
export function renderHistorico(historico) {
    const itens = historico.map((texto) => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = texto;
        return li;
    });

    historicoLista.replaceChildren(...itens);
}