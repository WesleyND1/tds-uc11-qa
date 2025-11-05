/* usando o 'export' para que outros arquivos js possam importar sua função*/

export function calcularTotalCarrinho(itens, cupom){
    let total = 0;
    if(!itens || itens.length === 0){
        return 0; // Se não há itens o seu total é Zero
    }

    //1. Soma o preço X a quantidade.
    for (const item of itens){
        total += item.preco * item.qtd;
    }

    // 2. Aplicar o cupom de Desconto
    if(cupom && cupom.toUpperCase() === 'DEZOFF'){
        total = total * 0.90; // aplica no calculo 10% de desconto direto
    }

    // 3. aredonda para 2 casas decimais.

    return Math.round(total * 100)/100;
}