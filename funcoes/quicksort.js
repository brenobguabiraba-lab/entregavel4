function quicksort(vetor) {

    if (!Array.isArray(vetor)) {
        throw new Error('A entrada deve ser um array');
    }

    if (vetor.length <= 1) {
        return vetor;
    }

    const pivo = vetor[0];

    const menores = [];
    const maiores = [];

    for (let i = 1; i < vetor.length; i++) {

        if (vetor[i] < pivo) {
            menores.push(vetor[i]);
        } else {
            maiores.push(vetor[i]);
        }
    }

    return [
        ...quicksort(menores),
        pivo,
        ...quicksort(maiores)
    ];
}

module.exports = quicksort;