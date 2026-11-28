
function magic_square_test(my_matrix: number[][]): boolean {
  const row_sums: number[] = my_matrix.map(row => row.reduce((a: number, b: number) => a + b));
  const col_sums: number[] = my_matrix.map(row => row.reduce((a: number, b: number) => a + b, 0));
  const diagonal_sums: number[] = my_matrix.map((row, i) => row[i] + row[my_matrix.length - i - 1]);
  const sums: number[] = [...row_sums, ...col_sums, ...diagonal_sums];
  
  return new Set(sums).size === 1;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate whether the matrix is a magic square.
