
function sort_matrix(M: number[][]): number[][] {
    // Compute the sums of each row
    const sums: number[] = M.map((i) => i.reduce((a: number, b: number) => a + b));
    // Make a copy of the original matrix, because sort isn't in-place in TS
    let res: number[][] = JSON.parse(JSON.stringify(M));

    // Sort matrix rows according to sum of rows
    res = res.sort((a, b) => sums[res.indexOf(a)] - sums[res.indexOf(b)]);

    return res;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.
