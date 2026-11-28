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

    // Check if the matrix is a valid magic square
    for (let i = 0; i < n; i++) {
        if (my_matrix[i].reduce((a: number, b: number) => a + b) !== magic_number || my_matrix[i].find(x => x < 1 || x > n * n)!) {
            return false;
        }
    }
    for (let j = 0; j < m; j++) {
        if (my_matrix.map(row => row[j]).reduce((a: number, b: number) => a + b) !== magic_number) {
            return false;
        }
    }

    return true;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate whether the matrix is a magic square.