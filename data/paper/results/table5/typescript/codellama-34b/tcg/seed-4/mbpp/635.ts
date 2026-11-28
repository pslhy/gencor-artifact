function heap_sort(iterable: number[]): number[] {
  const array: number[] = [];

  for (const element of iterable) {
    array.push(element);
  }

  for (let i = Math.floor(array.length / 2) - 1; i >= 0; i--) {
    heap_sort(array.slice(i + 1, array.length));
  }

  for (let i = array.length - 1; i >= 0; i--) {
    array[0] = array[i];
    array.pop(
      )!;
    heap_sort(array.slice(0, i));
  }

  return array;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.