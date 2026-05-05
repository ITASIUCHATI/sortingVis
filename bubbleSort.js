export function* bubbleSort(arr, metrics) {
  const a = [...arr];
  const n = a.length;
  const sorted = [];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      metrics.comparisons++;
      metrics.accesses += 2;

      yield {
        array: [...a],
        active: [j, j + 1],
        sorted: [...sorted],
        metrics: { ...metrics }
      };

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        metrics.swaps++;

        yield {
          array: [...a],
          active: [j, j + 1],
          sorted: [...sorted],
          metrics: { ...metrics }
        };
      }
    }
    sorted.push(n - i - 1);
  }

  return {
    array: [...a],
    sorted: Array.from({ length: n }, (_, i) => i),
    metrics: { ...metrics }
  };
}