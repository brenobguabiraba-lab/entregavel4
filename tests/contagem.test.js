const contagem = require('../funcoes/contagem');

test('deve contar de 1 até 5', () => {

    expect(contagem(1, 5)).toMatchObject(
        [1, 2, 3, 4, 5]
    );

});

test('deve contar de 3 até 7', () => {

    expect(contagem(3, 7)).toMatchObject(
        [3, 4, 5, 6, 7]
    );

});