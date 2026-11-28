function maxAverageOfPath(cost: number[][]): number {
    const n = cost.length;
    const dp = new Array(n).fill(0).map(_ => new Array(n).fill(-1));
    dp[n-1][n-1] = cost[n-1][n-1];

    const dir = [[0, 1], [1, 0]];
    for (let i = n - 1; i >= 0; --i) {
        for (let j = n - 1; j >= 0; --j) {
            if (i == n - 1 && j == n - 1) continue;
            for (const d of dir) {
                const ni = i + d[0];
                const nj = j + d[1];
                if (ni < n && nj < n && dp[ni][nj] >= 0) {
                    dp[i][j] = Math.max(dp[i][j], dp[ni][nj] + cost[i][j]);
                }
            }
        }
    }

    let allPathsTotalCost = 0;
    let allPathsCount = 0;
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < n; ++j) {
            if (i == n - 1 || j == n - 1 || dp[i+1][j] < dp[i][j+1]) {
                allPathsTotalCost += dp[i][j];
                allPathsCount += 1;
            }
        }
    }

    return allPathsTotalCost / allPathsCount;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.