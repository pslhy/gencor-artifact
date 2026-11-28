
function magic_square_test(my_matrix: number[][]): boolean {
    const n = my_matrix.length;
    const m = my_matrix[0].length;

    // Check if the matrix is a square matrix
    if (n !== m) {
        return false;
    }

    // Check if the matrix has a magic number
    const magic_number = (n * (n * n + 1)) / 2;
    if (my_matrix.some(row => row.reduce((a: number, b: number) => a + b) !== magic_number)) {
        return false;
    }

    // Check if the matrix satisfies the diagonal sum condition
    const diag_sum = (i: number) => my_matrix[i][i] + my_matrix[n - i - 1][i];
    const diag1_sum = diag_sum(0);
    const diag2_sum = diag_sum(1);
    if (diag1_sum !== diag2_sum) {
        return false;
    }

    // Check if the matrix satisfies the column sum condition
    const col_sum = (i: number) => my_matrix.reduce((a: number, row: number[]) => a + row[i], 0);
    const col1_sum = col_sum(0);
    const col2_sum = col_sum(1);
    if (col1_sum !== col2_sum) {
        return false;
    }

    return true;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate whether the matrix is a magic square.
