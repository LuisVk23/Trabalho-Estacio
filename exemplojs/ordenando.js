const swap = (vetor, i, j) => {
  [vetor[i], vetor[j]] = [vetor[j], vetor[i]];
};

const shuffle = (vetor, trocas = 10) => {
  for (let k = 0; k < trocas; k++) {
    const i = Math.floor(Math.random() * vetor.length);
    const j = Math.floor(Math.random() * vetor.length);
    swap(vetor, i, j);
  }
  return vetor;
};

const bubble_sort = (vetor) => {
  let n = vetor.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (vetor[j] > vetor[j + 1]) {
        swap(vetor, j, j + 1);
      }
    }
  }
  return vetor;
};

const selection_sort = (vetor) => {
  let n = vetor.length;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (vetor[j] < vetor[min]) min = j;
    }
    swap(vetor, i, min);
  }
  return vetor;
};

const particionamento = (vetor, inicio, fim) => {
  const pivot = vetor[fim];
  let i = inicio - 1;
  for (let j = inicio; j < fim; j++) {
    if (vetor[j] < pivot) {
      i++;
      swap(vetor, i, j);
    }
  }
  swap(vetor, i + 1, fim);
  return i + 1;
};

const quick_sort = (vetor, inicio = 0, fim = vetor.length - 1) => {
  if (inicio < fim) {
    const pi = particionamento(vetor, inicio, fim);
    quick_sort(vetor, inicio, pi - 1);
    quick_sort(vetor, pi + 1, fim);
  }
  return vetor;
};