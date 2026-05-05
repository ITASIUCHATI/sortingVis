export function* mergeSort(arr, metrics) {
  const a = [...arr];
  yield* mergeSortHelper(a, 0, a.length - 1, metrics);
}

function* mergeSortHelper(a, l, r, metrics) {
  if (l >= r) return;

  const mid = Math.floor((l + r) / 2);

  yield* mergeSortHelper(a, l, mid, metrics);
  yield* mergeSortHelper(a, mid + 1, r, metrics);
  yield* merge(a, l, mid, r, metrics);
}

function* merge(a, l, m, r, metrics) {
  const left = a.slice(l, m + 1);
  const right = a.slice(m + 1, r + 1);

  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    metrics.comparisons++;
    metrics.accesses += 2;

    yield {
      array: [...a],
      active: [k],
      metrics: { ...metrics }
    };

    if (left[i] <= right[j]) {
      a[k++] = left[i++];
    } else {
      a[k++] = right[j++];
    }
  }

  while (i < left.length) a[k++] = left[i++];
  while (j < right.length) a[k++] = right[j++];
}