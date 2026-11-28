function magic_square_test(my_matrix: number[][]): boolean {
    const sum = my_matrix[0].reduce((a: number, b: number) => a + b, 0);
    let colsum: number;
    let diagsum1: number = 0;
    let diagsum2: number = 0;

    for (let i = 0; i < my_matrix.length; i++) {
        colsum = 0;
        for (let j = 0; j < my_matrix[i].length; j++) {
            colsum += my_matrix[j][i];
            if (i === j) diagsum1 += my_matrix[i][j];
            if ((i + j) === (my_matrix.length - 1)) diagsum2 += my_matrix[i][j];
        }
        if (colsum !== sum) return false;
    }
    return diagsum1 === sum && diagsum2 === sum;
}

// example usage
let matrix = [
    [2, 7, 6],
    [9, 5, 1],
    [4, 3, 8]
];

let isMagicSquare = magic_square_test(matrix);

if (isMagicSquare) {
    // the matrix is magical
    // do something...
} else {
    // the matrix is not magical
    // do something else...
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate whether the matrix is a magic square.