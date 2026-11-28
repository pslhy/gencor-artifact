function magic_square_test(my_matrix: number[][]): boolean {
  if(my_matrix.length === 5){
    const sum_of_columns = my_matrix.map(row => row.reduce((a: number, b: number) => a + b, 0));
    const sum_of_rows = my_matrix.reduce((a: number[], v: number[]) => {
      a.push(v.reduce((b: number, c: number) => b + c, 0));
      return a;
    }, []);
    const diagonal_one = my_matrix.map((row, i) => row[i]).reduce((a: number, b: number) => a + b, 0);
    const diagonal_two = my_matrix.map((row, i) => row[my_matrix.length - i - 1]).reduce((a: number, b: number) => a + b, 0);
    const sum_of_diagonals = diagonal_one + diagonal_two;
    if(sum_of_columns.every(x => x === sum_of_rows[0]) && sum_of_rows.every(x => x === sum_of_columns[0]) && sum_of_diagonals === sum_of_columns[0]*2){
      return true;
    }
  }
  return false;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate whether the matrix is a magic square.