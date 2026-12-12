// Responsável pelo histórico das rolagens, mostrado no menu.

// Lista com o texto das últimas rolagens (a mais recente primeiro)
export const history = [];

// Quantas rolagens ficam guardadas
const LIMIT = 10;

// Adiciona a rolagem mais recente no topo e descarta a mais antiga se passar do limite
export function addToHistory(text) {
    history.unshift(text);        // coloca no INÍCIO do array

    if (history.length > LIMIT) {
        history.pop();            // remove o último (o mais antigo)
    }
}

// Esvazia o histórico (length = 0 mantém a mesma lista usada nos outros arquivos)
export function clearHistory() {
    history.length = 0;
}