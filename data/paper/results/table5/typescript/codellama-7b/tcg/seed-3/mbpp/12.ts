function sort_matrix(M: number[][]): number[][] {
  return M.sort((a, b) => a.reduce((acc1: number, x: number) => acc1 + x, 0) - b.reduce((acc2: number, x: number) => acc2 + x, 0));
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.