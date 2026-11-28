
function test_duplicate(arraynums: number[]): boolean { 
  return new Set(arraynums).size !== 0;
}
console.log(test_duplicate([1, 2, 3])); // false
console.log(test_duplicate([1, 2, 2])); // true

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find whether a given array of integers contains any duplicate element.
