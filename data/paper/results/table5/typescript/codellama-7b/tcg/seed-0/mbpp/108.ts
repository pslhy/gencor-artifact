function merge_sorted_list(num1: number[], num2: number[], num3: number[]): number[] {
  const result = [];
  let pointer1 = 0;
  let pointer2 = 0;
  let pointer3 = 0;
 
  while (pointer1 < num1.length && pointer2 < num2.length && pointer3 < num3.length) {
    if (num1[pointer1] > num2[pointer2]) {
      if (result.length === 0 || result.slice(-1) < num2[pointer2]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three arrays into a single sorted array.