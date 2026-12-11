export const history = [];

const LIMIT = 10;

export function addToHistory(text) {
    history.unshift(text);        // coloca no INÍCIO do array

    if (history.length > LIMIT) {
        history.pop();            // remove o último (o mais antigo)
    }
}

export function clearHistory() {
    history.length = 0;
}