
function magic_square_test(my_matrix: number[][]): boolean {  
    let sum1: number = 0;
    let sum2: number = 0;
    let sum3: number = 0;  
    let sum4: number = 0;
    let sum5: number = 0;
    let x: number = 0;
    let y: number = 0;  
    let n: number = my_matrix.length;

    for (x = 0; x < n; x++) {
        sum1 += my_matrix[x][0];
        sum2 += my_matrix[x][n - 1 - x];
    }

    for (x = 1; x < n; x++) {
        sum3 += my_matrix[x][x];
    }

    for (x = 0; x < n; x++) {
        for (y = 0; y < n; y++) {
            sum4 += my_matrix[0][y];
            sum5 += my_matrix[x][y];
        }
        if (sum4 == sum1 && sum5 == sum1) {
            sum4 = sum5 = 0;
        } else {
            return false;
        }
    }
    return (sum1 == sum3 && sum2 == sum3);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate whether the matrix is a magic square.
