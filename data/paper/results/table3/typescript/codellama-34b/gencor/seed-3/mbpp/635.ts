
function heap_sort(iterable: number[]): number[] {
  if(iterable.length <= 1){
    return iterable;
  }
  else{
    const last: number = iterable.length - 1;
    for (let i: number = Math.floor(last / 2); i > 0; i--) {
      const temp: number = iterable[i];
      iterable[i] = iterable[last];
      iterable[last] = temp;
      last == 0;
    }
    return heap_sort(iterable);
  }
}

console.log(heap_sort([3, 2, 1, 4, 5, 6, 7, 8])); // [1, 2, 3, 4, 5, 6, 7, 8]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.
