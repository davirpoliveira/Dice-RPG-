import { quantidade } from "./elements.js";

export const pool = [];

export function addToPool(sides) {
    const amount = Math.min(
    Math.max(parseInt(quantidade.value) || 1, 1),
    100
);

    const diceStorage = pool.find((item) => item.sides === sides);
    
if (diceStorage) {
    
    diceStorage.amount += amount;
} else {
    pool.push({ amount, sides });
}
}

export function clearPool() {
    pool.length = 0;
}