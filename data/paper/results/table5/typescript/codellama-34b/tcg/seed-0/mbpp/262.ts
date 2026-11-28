function split_two_parts(list1: any[], L: number): any {
  const left = list1.slice(0, L);
  const right = list1.slice(L, list1.length);
  return [
      left,
      right
  ];
}

const list1 = [1, 2, 3, 4, 5, 6, 7];
const L = 3;
const result = split_two_parts(list1, L);
// result = [[1, 2, 3], [4, 5, 6, 7]];


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an array and an integer L and splits the given array into two parts where the length of the first part of the array is L, and returns the resulting arrays in an array.