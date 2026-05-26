const numeroPrimo = require('../funcoes/numeroprimo');

test('7 deve ser primo', () => {

    expect(numeroPrimo(7)).toBe(true);

});

test('10 não deve ser primo', () => {

    expect(numeroPrimo(10)).toBe(false);

});