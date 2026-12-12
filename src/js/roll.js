// Responsável por rolar os dados. É a parte central do projeto.

// Sorteia um número de 1 até o número de lados do dado.
function rollOne(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

// Rola tudo que está no pool, que é uma lista de { amount, sides }
// (ex.: [{ amount: 2, sides: 6 }, { amount: 1, sides: 8 }]),
// e soma o modificador (mod) ao resultado.
// Só calcula: quem mostra na tela é o tela.js.
export function rollPool(pool, mod) {

    // Rola cada grupo e guarda os resultados individuais
    const grupos = pool.map(({ amount, sides }) => {
        const result = [];
        for (let i = 0; i < amount; i++) {
            result.push(rollOne(sides));
        }
        return { amount, sides, result };
    });
    // Destaque: "min" se TODOS os dados saíram 1, "max" se TODOS saíram o máximo
    const todosMin = grupos.every((g) => g.result.every((r) => r === 1));
    const todosMax = grupos.every((g) => g.result.every((r) => r === g.sides));

    let destaque = "";
    if (todosMax) destaque = "max";
    else if (todosMin) destaque = "min";

    // Soma todos os dados de todos os grupos e adiciona o modificador
    const soma = grupos
        .flatMap((g) => g.result)
        .reduce((acc, dado) => acc + dado, 0);
    const total = soma + mod;

    // Texto do modificador: " + 3", " - 2" ou vazio quando for 0
    let textoMod = "";
    if (mod > 0) textoMod = ` + ${mod}`;
    if (mod < 0) textoMod = ` - ${Math.abs(mod)}`;

    const formula = grupos.map((g) => `${g.amount}d${g.sides}`).join(" + ") + textoMod;
    const detalhe = grupos.map((g) => `[${g.result.join(", ")}]`).join(" + ") + textoMod;

    // "Simples" = um único dado sem modificador, então não precisa de detalhe
    const totalDeDados = grupos.reduce((acc, g) => acc + g.amount, 0);
    const simples = mod === 0 && totalDeDados === 1;

        return {
            formula,
            detalhe: simples ? "" : detalhe,
            total,
            destaque,
            texto: simples ? `${formula} → ${total}` : `${formula} = ${detalhe} → ${total}`,
    };
}