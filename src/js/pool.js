// Responsável pelo "pool": a lista dos dados escolhidos antes de rolar.

import { quantidade } from "./elements.js";

// Lista de grupos de dados. Cada item é { amount, sides },
// ex.: [{ amount: 2, sides: 4 }, { amount: 1, sides: 20 }]
export const pool = [];

// Adiciona ao pool a quantidade indicada no campo Amount, do dado com "sides" lados.
export function addToPool(sides) {
    // Lê o Amount e limita entre 1 e 100 (se estiver vazio ou inválido, usa 1)
    const amount = Math.min(
        Math.max(parseInt(quantidade.value) || 1, 1),
        100
    );

    // Procura se já existe um grupo com esse número de lados
    const diceStorage = pool.find((item) => item.sides === sides);

    if (diceStorage) {
        // Já existe: só soma a quantidade nova ao grupo
        diceStorage.amount += amount;
    } else {
        // Não existe: cria um grupo novo
        pool.push({ amount, sides });
    }
}

// Esvazia o pool. Usa length = 0 (e não pool = []) porque os outros
// arquivos compartilham a mesma lista exportada.
export function clearPool() {
    pool.length = 0;
}