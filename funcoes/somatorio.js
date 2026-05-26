function somatorio(numero) {

    if (typeof numero !== 'number') {
        throw new Error('A entrada deve ser um número');
    }

    if (!Number.isInteger(numero)) {
        throw new Error('A entrada deve ser inteira');
    }

    if (numero < 0) {
        throw new Error('Número inválido');
    }

    let soma = 0;

    for (let i = 1; i <= numero; i++) {
        soma += i;
    }

    return soma;
}

module.exports = somatorio;