
function magic_square_test(my_matrix: number[][]): boolean {
    const sum = my_matrix[0].reduce((a: number, b: number) => a + b, 0);
    const n = my_matrix[0].length;
    let colSum: number[] = new Array(n).fill(0);
    let rowSum: number[] = new Array(n).fill(0);
    let diagSum1 = 0;
    let diagSum2 = 0;

    for (let i = 0; i < n; i++) {
        rowSum[i] = my_matrix[i].reduce((a: number, b: number) => a + b, 0);
        if (rowSum[i] !== sum) {
            return false;
        }
        for (let j = 0; j < n; j++) {
            colSum[j] += my_matrix[i][j];
            if (i === j) {
                diagSum1 += my_matrix[i][j];
            }
            if (i + j === n - 1) {
                diagSum2 += my_matrix[i][j];
            }
        }
    }

    if (colSum.some((value: number) => value !== sum) || diagSum1 !== sum || diagSum2 !== sum) {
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
