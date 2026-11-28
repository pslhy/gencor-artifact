function extract_nth_element(list1: [string, number, number][], n: number): any[] {
  if (n >= list1.length) {
    throw new Error("Index out of bounds");
  }
  return list1[n][1] !== undefined && list1[n][2] !== undefined
    ? [list1[n][1], list1[n][2]]
    : list1[n][1] !== undefined
    ? [list1[n][1]]
    : [list1[n][0], list1[n][1], list1[n][2], list1[n][1], list1[n][2]];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the nth element from a given array of arrays.