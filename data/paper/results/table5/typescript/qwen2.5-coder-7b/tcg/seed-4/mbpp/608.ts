function bell_Number(n: number): number { 
    // declare a 2d array for storing previous bell number
    let table = Array.from({ length: n + 1 }, 
                    _ => Array.from({ length: n + 1 }, _2 => 0)); 
  
    // initializing first value of table 
    table[0][0] = 1;  
  
    // calculating bell number using formula 
    for (let i = 1; i <= n; i++) {  
        // calculating jth element of ith row as j*(j-1)th 
        // element + (j-1)th element of (i-1)th row. 
        for (let j = 0; j <= i; j++) { 
            if (j === 0) { 
                table[i][j] = table[i - 1][i - 1]; 
            } else { 
                table[i][j] = j * table[i][j - 1] + table[i - 1][j - 1]; 
            } 
        } 
    } 
    return table[n][0]; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find nth bell number.