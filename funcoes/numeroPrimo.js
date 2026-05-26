function numeroPrimo(numero) {

    if (typeof numero !== 'number') {
        throw new Error('A entrada deve ser um número');
    }

    if (!Number.isInteger(numero)) {
        throw new Error('A entrada deve ser inteira');
    }

    if (numero <= 1) {
        return false;
    }

    for (let i = 2; i < numero; i++) {

        if (numero % i === 0) {
            return false;
        }
    }

    return true;
}

module.exports = numeroPrimo;