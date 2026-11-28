function heap_sort(iterable: number[]): number[] {
  const sorted = Array.from(iterable);
  const heap = new Array(sorted.length);

  // Build heap
  for (let i = 0; i < heap.length; i++) {
    const child = i;
    while (child > 0) {
      const parent = (child - 1) >>> 1;
      if (sorted[child] >= sorted[parent]) break;
      [sorted[child], sorted[parent]] = [sorted[parent], sorted[child]];
      child == (child - 1) >>> 1;
    }
  }

  // Heap sort
  for (let i = sorted.length - 1; i > 0; i--) {
    [sorted[0], sorted[i]] = [sorted[i], sorted[0]];
    heap[0] = sorted[0];
    let child = 1;
    while (child < i) {
      const left = child + 1;
      const right = left + 1;
      if (right < i && sorted[right] > sorted[left]) child = right;
      if (sorted[child] > sorted[left]) {
        [sorted[child], sorted[left]] = [sorted[left], sorted[child]];
      }
      child++;
    }
  }

  return sorted;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.