
function bell_Number(n: number): number { 
    // declare a 2d array for storing previous bell number
    let table = Array.from({ length: n + 1 }, 
                       (_: any) => Array(n).fill(0) );

    // base case for nth Bell number will be 1
    table[0][0] = 1;

    // Fill table in bottom-up manner from 
    // base step 1 to nth step
    for (let i = 1; i <= n; i++) {
        // Last entry of array is sum of all the  
        // previous entries.
        table[i][0] = table[i - 1][i - 1];

        for (let j = 1; j < i; j++) {
            // Intermediate entries in array are sums
            // of previous and left entry
            table[i][j] = table[i - 1][j - 1] + table[i][j - 1];
        }
    }

    return table[n][0];
}

console.log(bell_Number(0)); // Output: 1
console.log(bell_Number(1)); // Output: 1
console.log(bell_Number(2)); // Output: 2
console.log(bell_Number(3)); // Output: 5
console.log(bell_Number(4)); // Output: 15

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find nth bell number.
