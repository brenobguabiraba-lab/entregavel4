const mdc = require('../funcoes/mdc');

test('o MDC entre 10 e 5 deve ser 5', () => {

    expect(mdc(10, 5)).toBe(5);

});

test('o MDC entre 20 e 8 deve ser 4', () => {

    expect(mdc(20, 8)).toBe(4);

});