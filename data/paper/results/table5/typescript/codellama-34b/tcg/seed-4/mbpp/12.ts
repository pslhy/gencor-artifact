function sort_matrix(M: number[][]): number[][] {
   const N: number = M.length;
   const C: number[] = [...Array(N + 1)].fill(0);
   for (let i = 0; i < N; i++) {
       const row_sum: number = M[i].reduce((a: number, b: number) => a + b, 0);
       C[i] = C[i - 1] + row_sum;
   }
   const D: number[][] = [...Array(N + 1)].fill(0).map((_, i) => M[i].slice());
   for (let i = 0; i < N; i++) {
       const max_row_sum: number = Math.max(...C);
       const max_row_index: number = C.indexOf(max_row_sum);
       D[N - i] = M[max_row_index];
       C[max_row_index] = 0;
   }
   return D;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.