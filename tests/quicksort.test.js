const quicksort = require('../funcoes/quicksort');

test('deve ordenar corretamente um vetor', () => {

    expect(quicksort([5, 2, 8, 1])).toMatchObject(
        [1, 2, 5, 8]
    );

});

test('deve ordenar outro vetor corretamente', () => {

    expect(quicksort([10, 7, 3, 9])).toMatchObject(
        [3, 7, 9, 10]
    );

});