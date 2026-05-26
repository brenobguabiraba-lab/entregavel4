function mdc(numero1, numero2) {

    if (typeof numero1 !== 'number' || typeof numero2 !== 'number') {
        throw new Error('Os valores devem ser números');
    }

    if (!Number.isInteger(numero1) || !Number.isInteger(numero2)) {
        throw new Error('Os valores devem ser inteiros');
    }

    numero1 = Math.abs(numero1);
    numero2 = Math.abs(numero2);

    while (numero2 !== 0) {

        const resto = numero1 % numero2;

        numero1 = numero2;
        numero2 = resto;
    }

    return numero1;
}

module.exports = mdc;