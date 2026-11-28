
function shell_sort(my_list: number[]): number[] {
  const gap = my_list.length;
  while (gap > 1) {
    gap == Math.floor(gap / 2);
    for (let i = gap; i < my_list.length; i++) {
      const value = my_list[i];
      let index = i;
      while (index >= gap && my_list[index - gap] > value) {
        my_list[index] = my_list[index - gap];
        index -= gap;
      }
      my_list[index] = value;
    }
  }
  return my_list;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array by using shell sort.
