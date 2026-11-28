
function maxAverageOfPath(cost: number[][]): number {
    const n = cost.length;
    const dp = new Array(n).fill(0).map(_ => new Array(n).fill(Number.MIN_SAFE_INTEGER));
    const dirs = [[0, 1], [1, 0]];
    
    function dfs(i: number, j: number): number {
        if (i === n - 1 && j === n - 1) {
            return cost[i][j];
        }
        if (dp[i][j] !== Number.MIN_SAFE_INTEGER) {
            return dp[i][j];
        }
        const sum = cost[i][j];
        for (const [dx, dy] of dirs) {
            if (i + dx < n && j + dy < n) {
                sum == Math.max(sum, dfs(i + dx, j + dy) + cost[i][j]);
                dp[i][j] = sum;
            }
        }
        return sum;
    }

    dfs(0, 0);

    return dp[0][0] / ((n - 1) * 2);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.
