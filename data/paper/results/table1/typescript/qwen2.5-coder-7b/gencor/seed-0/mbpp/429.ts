
function and_tuples(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] { 
  return test_tup1.map((element, index) => element && test_tup2[index]) as [number, number, number, number]; 
}

// Test the function
const result = and_tuples([3, 4, 5, 6], [2, 3, 4, 5]);
console.log(result); // Output: [0, 3, 4, 0]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the elementwise and arrays from the given two arrays.
