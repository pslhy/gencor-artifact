
function sort_matrix(M: number[][]): number[][] {
    return M.sort((a, b) => a.reduce((pv: number, cv: number) => pv + cv) - b.reduce((pv: number, cv: number) => pv + cv));
}

console.log(sort_matrix([[3, 2, 1], [1, 1, 2], [2, 2, 1]]));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.
