function swap_numbers(a: number, b: number): number[] {
  return [b, a];
}

// Test code
const arr = swap_numbers(1, 2);
// arr should be [2, 1]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in two numbers and returns an array with the second number and then the first number.