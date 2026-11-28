
function magic_square_test(my_matrix: number[][]): boolean {
    const magicConst = my_matrix.reduce((val1: number, val2: number[]) => val1 + val2.reduce((val1: number, val2: number) => val1 + val2, 0), 0) / (2 * my_matrix.length);
    for (let i = 0; i < my_matrix.length; i++) {
        let sum1 = 0;
        let sum2 = 0;
        for (let j = 0; j < my_matrix[i].length; j++) {
            sum1 += my_matrix[i][j];
            sum2 += my_matrix[j][i];
        }
        if (Math.abs(sum1 - magicConst) > 1e-9 || Math.abs(sum2 - magicConst) > 1e-9) return false;
    }
    let sum3 = 0;
    let sum4 = 0;
    for (let i = 0; i < my_matrix.length; i++) {
        sum3 += my_matrix[i][i];
        sum4 += my_matrix[i][my_matrix.length - i - 1];
    }
    if (Math.abs(sum3 - magicConst) > 1e-9 || Math.abs(sum4 - magicConst) > 1e-9) return false;
    return true;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate whether the matrix is a magic square.
