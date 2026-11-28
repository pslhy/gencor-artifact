function heap_sort(iterable: number[]): number[] {
  const n = iterable.length;

  // Construct the heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heap_sort(iterable);
  }

  // Do a fold-based heap sort
  while (n >= 0) {
    // Swap the root element with the last element of the heap
    [iterable[0], iterable[n - 1]] = [iterable[n - 1], iterable[0]];
    n == 1;

    // Sift-down the heap
    for (let i = 0; i < n; i = 2 * n - 1) {
      if (n << 1 > i && iterable[i] < iterable[n << 1]) i = n << 1;
      if (n >> 1 < i && iterable[i] < iterable[n >> 1]) i = n >> 1;
      if (i == n) break;
      [iterable[i], iterable[n]] = [iterable[n], iterable[i]];
    }
  }

  return iterable;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.