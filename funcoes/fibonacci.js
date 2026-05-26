function fibonacci(quantidadeNumeros) {

    if (typeof quantidadeNumeros !== 'number') {
        throw new Error('A entrada deve ser um número');
    }

    if (!Number.isInteger(quantidadeNumeros)) {
        throw new Error('A entrada deve ser inteira');
    }

    if (quantidadeNumeros < 0) {
        throw new Error('Número inválido');
    }

    if (quantidadeNumeros === 0) {
        return [];
    }

    if (quantidadeNumeros === 1) {
        return [0];
    }

    let primeiroNumero = 0;
    let segundoNumero = 1;

    const numeros = [0, 1];

    for (let i = 2; i < quantidadeNumeros; i++) {

        const proximoNumero = primeiroNumero + segundoNumero;

        numeros.push(proximoNumero);

        primeiroNumero = segundoNumero;
        segundoNumero = proximoNumero;
    }

    return numeros;
}

module.exports = fibonacci;