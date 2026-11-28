
function multiply_elements(test_tup: number[]): any[] {
  if (test_tup.length <= 2) {
    throw new Error("Must pass in an array of at least length 2");
  }
  const n: number = test_tup.length - 1;
  return test_tup.slice(0, n).map((val, i) => val * test_tup[i + 1]);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes as input an array of numbers (t_1,...,t_{N+1}) and returns an array of length N where the i-th element of the array is equal to t_i * t_{i+1}.
