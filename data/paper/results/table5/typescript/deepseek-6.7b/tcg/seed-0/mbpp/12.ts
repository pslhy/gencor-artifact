function sort_matrix(M: number[][]): number[][] {
    const sum = (array: number[]) : number => array.reduce((a: number, b: number) => a + b, 0);
  
    return M.sort((a: number[], b: number[]) => sum(a) - sum(b));
}

//Example usage:
let M= [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

sort_matrix(M);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.