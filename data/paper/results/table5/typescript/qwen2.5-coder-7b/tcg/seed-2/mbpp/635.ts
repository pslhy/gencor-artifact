function heap_sort(iterable: number[]): number[] { // Complexity: O(n log n)
  let length = iterable.length;

  for (let i = length; i >= 0; i--) {
    heap_sort(heap_sort(iterable));
  }
  for (let i = length - 1; i > 0; i--) {
    [iterable[0], iterable[i]] = [iterable[i], iterable[0]];
    length--;
    heap_sort(heap_sort(iterable));
  }
  return iterable;

  function heap_sortheapify(arr: number[], i: number, size: number) :void { // Build Max Heap
    let largest = i;
    let left = i * 2 + 1;
    let right = i * 2 + 2;

    if (left < size && arr[i] < arr[left]) largest = left;
    if (right < size && arr[largest] < arr[right]) largest = right;
    if (largest != i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      heap_sortheapify(arr, largest, size);
    }
  }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.