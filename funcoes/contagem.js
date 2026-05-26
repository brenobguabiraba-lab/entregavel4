function contagem(inicio, fim) {

    if (typeof inicio !== 'number' || typeof fim !== 'number') {
        throw new Error('Os valores devem ser números');
    }

    if (!Number.isInteger(inicio) || !Number.isInteger(fim)) {
        throw new Error('Os valores devem ser inteiros');
    }

    const numeros = [];

    for (let i = inicio; i <= fim; i++) {
        numeros.push(i);
    }

    return numeros;
}

module.exports = contagem;