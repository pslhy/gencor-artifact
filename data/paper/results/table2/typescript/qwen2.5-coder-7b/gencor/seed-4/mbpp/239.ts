
function get_total_number_of_sequences(m: number, n: number): number { 
    // Initialize a 2D array for dynamic programming
    let dp: number[][] = Array.from({ length: m + 1 }, 
                               (v: number) => new Array(n + 1).fill(0));

    // Initialize the first row of the dp array
    for(let i = 1; i <= m; i++) {
        dp[i][1] = i;
    }

    // Fill the dp array using bottom-up dynamic programming
    for(let i = 2; i <= n; i++) {
        for(let j = 1; j <= m; j++) {
            dp[j][i] = dp[j - 1][i] + dp[j / 2][i - 1];
        }
    }

    // The result is stored in dp[m][n]
    return dp[m][n];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m.
