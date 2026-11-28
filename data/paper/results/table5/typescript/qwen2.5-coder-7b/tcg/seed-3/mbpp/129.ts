function magic_square_test(my_matrix: number[][]): boolean {  
    let sum1: number = 0;
    let sum2: number = 0;
  
    let len: number = my_matrix.length;  
    let temp: number = 0;  
  
    for (let i: number = 0; i < len; i++) {  
        // column values          
        sum2 = 0;  
        for (let j: number = 0; j < len; j++) {  
            sum2 += my_matrix[i][j];  
        }
        if (i === 0) {
            temp = sum2;
        }
        if (sum1 !== sum2 || sum2 !== temp) {
            return false;
        }
        sum1 = sum2;  
    }  
  
    // row values
    for (let i: number = 0; i < len; i++) {  
        sum2 = 0;  
        for (let j: number = 0; j < len; j++) {  
            sum2 += my_matrix[j][i];  
        }
        if (sum1 !== sum2) {
            return false;
        }
    }
    
    // diagonal one
    sum2 = 0;
    for (let i: number = 0; i < len; i++) {
        sum2 += my_matrix[i][i];
    }
    if (sum1 !== sum2) {
        return false;
    }
    
    // diagonal two
    sum2 = 0;
    for (let i: number = 0; i < len; i++) {
        sum2 += my_matrix[i][len - 1 - i];
    }
    if (sum1 !== sum2) {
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