const somatorio = require('../funcoes/somatorio');

test('somatório de 5 deve ser 15', () => {

    expect(somatorio(5)).toBe(15);

});

test('somatório de 3 deve ser 6', () => {

    expect(somatorio(3)).toBe(6);

});