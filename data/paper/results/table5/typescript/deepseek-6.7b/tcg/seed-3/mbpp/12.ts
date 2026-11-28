function sort_matrix(M: number[][]): number[][] {
    // Compute the sums of each row
    const sums: number[] = M.map((i) => i.reduce((a: number, b: number) => a + b, 0));

    // Create a map to keep track of the original indices
    const indices: number[] = sums.map((_, i) => i);

    // Sort the sums
    const sorted_sums: number[] = [...sums].sort((a, b) => a - b);
  
    // Prepare for the sorted matrix with initialized rows
    const sorted_M: number[][] = Array.from({length: M.length}, _ => Array(M[0].length).fill(0));

    // Sort the matrices according to sorted sums
    for (let i = 0; i < M.length; i++) {
        const idx: number = indices.indexOf(sums.indexOf(sorted_sums[i]));
        sorted_M[i] = M[idx];
    }

    return sorted_M;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.