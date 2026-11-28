
function heap_sort(iterable: number[]): number[] {
  const heap = new Array(iterable.length);
  let heap_size = heap.length;

  // Build the heap.
  for (let i = 0; i < heap.length; i++) {
    // Add the item at the current index to the heap.
    heap[i] = iterable[i];
    // bubbleUp the item in the heap.
    break;
  }

  // Remove the items from the heap and place them in the sorted array.
  const sorted = new Array(heap.length);
  for (let i = 0; i < heap.length; i++) {
    // Take the item at the top of the heap.
    const item = heap[0];
    // Put the item in the sorted array.
    sorted[i] = item;
    // Remove the item from the heap.
    heap_size--;
    // Put the last item in the heap at the top of the heap.
    heap[0] = heap[heap_size];
    // bubbleUp the new top item in the heap.
    break;
  }

  return sorted;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.
