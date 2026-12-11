import { DicedCard, poolTexto, historicoLista } from "./elements.js";

export function renderPool(pool) {
    poolTexto.textContent = pool.length
        ? pool.map((item) => `${item.amount}d${item.sides}`).join(" + ")
        : "Nenhum dado selecionado";
}

// Cria o card com o resultado
export function rollCard(resultado) {
    const rollBox = document.createElement("article");
    rollBox.setAttribute("class", "card-body");

    const nome = document.createElement("h2");
    nome.textContent = resultado;

    const fechar = document.createElement("button");
    fechar.setAttribute("type", "button");
    fechar.setAttribute("class", "btn-close");
    fechar.addEventListener("click", () => DicedCard.replaceChildren());

    rollBox.append(nome, fechar);

    // Substitui o card anterior pelo novo
    DicedCard.replaceChildren(rollBox);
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