
function maxAverageOfPath(cost: number[][]): number { 
    const n = cost.length;
    const dp = Array.from({ length: n }, 
                          (_v: number): number[] => Array(n).fill(-Infinity));

    dp[0][0] = cost[0][0];

    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < n; ++j) {
            if (i > 0 && dp[i][j] < dp[i - 1][j] + cost[i][j]) {
                dp[i][j] = dp[i - 1][j] + cost[i][j];
            }
            if (j > 0 && dp[i][j] < dp[i][j - 1] + cost[i][j]) {
                dp[i][j] = dp[i][j - 1] + cost[i][j];
            }
        }
    }

    return dp[n - 1][n - 1] / (2 * n - 1);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.
