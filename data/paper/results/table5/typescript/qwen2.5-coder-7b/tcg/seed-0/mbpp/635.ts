function heap_sort(iterable: number[]): number[] { 
  let size = iterable.length;

  // Create a max heap
  for (let step = Math.floor(size / 2) - 1; step >= 0; step--) {
    heap_sort(heap_sort(iterable));
  }

  // Extract elements from the heap
  for (let step = size - 1; step >= 0; step--) {
    [iterable[0], iterable[step]] = [iterable[step], iterable[0]]; // swap
    heap_sort(heap_sort(iterable));
  }

  return iterable;
}

function heap_sort_step(iterable: number[], step: number) : void {
  let biggest = step;
  let left = 2 * step + 1;
  let right = 2 * step + 2;

  // If left child is larger than root
  if (left < iterable.length && iterable[left] > iterable[biggest]) {
    biggest = left;
  }

  // If right child is larger than biggest so far
  if (right < iterable.length && iterable[right] > iterable[biggest]) {
    biggest = right;
  }

  // If biggest is not root
  if (biggest !== step) {
    [iterable[step], iterable[biggest]] = [iterable[biggest], iterable[step]]; // swap
    heap_sort(heap_sort(iterable));
  }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.