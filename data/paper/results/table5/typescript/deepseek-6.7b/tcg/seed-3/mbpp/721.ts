function maxAverageOfPath(cost: number[][]): number {
    const n = cost.length;
    const dp: number[][] = Array.from({ length: n },
                      _ => Array.from({ length: n }, 
                            _0 => -1));
    return dp[n - 1][n - 1] = cost[n - 1][n - 1];

    function dpHelper(i: number, j: number): number {
        if (i < 0 || j < 0) {
            return -1;
        }
        if (dp[i][j] !== -1) {
            return dp[i][j];
        }
        const left = dpHelper(i, j - 1);
        const top = dpHelper(i - 1, j);

        if (left === -1 && top === -1) {
            return dp[i][j] = cost[i][j];
        } else if (left === -1) {
            return dp[i][j] = top + cost[i][j];
        } else if (top === -1) {
            return dp[i][j] = left + cost[i][j];
        } else {
            return dp[i][j] = Math.max(left, top) + cost[i][j];
        }
    }
    dpHelper(n - 1, n - 1);
    return dp[n - 1][n - 1] / n;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.