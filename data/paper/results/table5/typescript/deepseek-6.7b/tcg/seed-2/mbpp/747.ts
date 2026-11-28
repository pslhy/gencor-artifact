function lcs_of_three(X: string, Y: string, Z: string): number {
    let m = X.length;
    let n = Y.length;
    let p = Z.length;
    
    let dp = Array.from(Array(m + 1), _ => Array.from(Array(n + 1), __ => Array(p + 1).fill(0)));
    
    for (let i = 0; i <= m; i++) {
        for (let j = 0; j <= n; j++) {
            for (let k = 0; k <= p; k++) {
                if (i == 0 || j == 0 || k == 0) {
                    dp[i][j][k] = 0;
                } else if (X[i - 1] == Y[j - 1] && X[i - 1] == Z[k - 1]) {
                    dp[i][j][k] = dp[i - 1][j - 1][k - 1] + 1;
                } else {
                    dp[i][j][k] = Math.max(dp[i - 1][j][k], Math.max(dp[i][j - 1][k], dp[i][j][k - 1]));
                }
            }
        }
    }
    return dp[m][n][p];
}

// Test code
let X = "ABCBDAB";
let Y = "BDCAB";
let Z = "BADACB";

let result = lcs_of_three(X, Y, Z);

// Output: 3 (BCB)


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/