function rollOne(sides){
    return Math.floor(Math.random() * sides) + 1;
}

export function rollPool(pool, mod){

    const grupos = pool.map(({amount, sides}) => {
        const result = [];
        for (let i = 0; i < amount; i++) {
            result.push(rollOne(sides));
        }

        return {amount, sides, result};
    });

    const soma = grupos
    
        .flatMap((g) => g.result)
        .reduce((acc, dado) => acc + dado, 0);
    const total = soma + mod;

    let textoMod = "";
        if (mod > 0) textoMod = ` + ${mod}`;
        if (mod < 0) textoMod = ` - ${Math.abs(mod)}`;

         
    const formula = grupos.map((g) => `${g.amount}d${g.sides}`).join(" + ");

    const detalhe = grupos.map((g) => `[${g.result.join(", ")}]`).join(" + ");

    const totalDeDados = grupos.reduce((acc, g) => acc + g.amount, 0);

    if (mod === 0 && totalDeDados === 1) {
        return `${formula} → ${total}`;
    }
    return `${formula}${textoMod} = ${detalhe}${textoMod} → ${total}`;
}

