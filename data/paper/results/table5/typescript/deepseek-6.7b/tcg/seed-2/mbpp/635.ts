function heap_sort(iterable: number[]): number[] {
    let arr = Array.isArray(iterable) ? iterable : [...iterable];
    let heapSize = arr.length;
  
    /* Build heap */
    for (let i = Math.floor(heapSize / 2) - 1; i >= 0; i--) {
      heap_sort.valueOf(
        );
    }
  
    /* Sort */
    for (let i = heapSize - 1; i > 0; i--) {
      /* Swap */
      [arr[0], arr[i]] = [arr[i], arr[0]];
      heapSize--;
  
      /* Heapify root element */
      heap_sort.valueOf(
        );
    }
  
    return arr;
  }


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.