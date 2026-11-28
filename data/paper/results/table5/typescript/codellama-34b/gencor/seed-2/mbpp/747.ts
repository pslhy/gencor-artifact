
function lcs_of_three(X: string, Y: string, Z: string): number {
    let dp: Array<Array<number[]> > = [];
    for (let i = 0; i <= X.length; i++) {
        for (let j = 0; j <= Y.length; j++) {
            dp[i][j] = new Array(Z.length + 1).fill(0);
        }
    }
    for (let i = 0; i <= X.length; i++) {
        for (let j = 0; j <= Y.length; j++) {
            for (let k = 0; k <= Z.length; k++) {
                if (i > 0 && j > 0 && k > 0) {
                    dp[i][j][k] = Math.min(dp[i - 1][j - 1][k], dp[i - 1][j][k - 1], dp[i][j - 1][k - 1]) + 1;
                } else {
                    dp[i][j][k] = 0;
                }
            }
        }
    }
    return dp[X.length][Y.length][Z.length];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/
